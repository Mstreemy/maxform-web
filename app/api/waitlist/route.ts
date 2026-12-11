import { NextResponse } from "next/server"
import { addSignup, dbConfigured, updateDetails } from "@/lib/db"
import { INTERESTS } from "@/lib/constants"

export const runtime = "nodejs"

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i
const WINDOW_MS = 10 * 60 * 1000
const MAX_PER_WINDOW = 8

// Best-effort per-instance throttle; serverless instances don't share memory.
const hits = new Map<string, number[]>()

function throttled(ip: string) {
  const now = Date.now()
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS)
  recent.push(now)
  hits.set(ip, recent)
  return recent.length > MAX_PER_WINDOW
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`)
}

// Failures here are logged, never shown to the visitor: their signup already succeeded.
async function notify(subject: string, text: string) {
  const tgToken = process.env.TELEGRAM_BOT_TOKEN
  const tgChat = process.env.TELEGRAM_CHAT_ID
  if (tgToken && tgChat) {
    try {
      const res = await fetch(`https://api.telegram.org/bot${tgToken}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chat_id: tgChat, text: `${subject}\n${text}` }),
        signal: AbortSignal.timeout(5000),
      })
      if (!res.ok) console.error("[waitlist] Telegram error", res.status, await res.text())
    } catch {
      console.error("[waitlist] Telegram request failed")
    }
  }

  // The topic name acts as the secret, so keep it unguessable.
  const ntfyTopic = process.env.NTFY_TOPIC
  if (ntfyTopic) {
    try {
      const res = await fetch(`https://ntfy.sh/${encodeURIComponent(ntfyTopic)}`, {
        method: "POST",
        headers: { Title: subject, Tags: "tada" },
        body: text,
        signal: AbortSignal.timeout(5000),
      })
      if (!res.ok) console.error("[waitlist] ntfy error", res.status, await res.text())
    } catch (err) {
      console.error("[waitlist] ntfy request failed", err)
    }
  }

  const apiKey = process.env.RESEND_API_KEY
  const to = (process.env.WAITLIST_NOTIFY_TO ?? "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean)
  if (!apiKey || to.length === 0) return

  // One request per recipient so one rejected address can't block the others.
  const from = process.env.WAITLIST_FROM ?? "MaxForm Waitlist <onboarding@resend.dev>"
  await Promise.all(
    to.map(async (recipient) => {
      try {
        const res = await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
          body: JSON.stringify({
            from,
            to: recipient,
            subject,
            text,
            html: `<p>${escapeHtml(text).replace(/\n/g, "<br>")}</p>`,
          }),
        })
        if (!res.ok) console.error(`[waitlist] Resend error for ${recipient}`, res.status, await res.text())
      } catch (err) {
        console.error(`[waitlist] Resend request failed for ${recipient}`, err)
      }
    }),
  )
}

function header(request: Request, name: string) {
  const value = request.headers.get(name)
  if (!value) return null
  try {
    return decodeURIComponent(value).slice(0, 80)
  } catch {
    return null
  }
}

function coordinate(request: Request, name: string, limit: number) {
  const value = Number(request.headers.get(name))
  return request.headers.get(name) && Number.isFinite(value) && Math.abs(value) <= limit ? Math.round(value * 100) / 100 : null
}

function placeOf(request: Request) {
  return {
    lat: coordinate(request, "x-vercel-ip-latitude", 90),
    lng: coordinate(request, "x-vercel-ip-longitude", 180),
    country: header(request, "x-vercel-ip-country"),
    region: header(request, "x-vercel-ip-country-region"),
    city: header(request, "x-vercel-ip-city"),
  }
}

function normalizePhone(raw: string) {
  const digits = raw.replace(/\D/g, "")
  if (digits.length < 10 || digits.length > 15) return null
  if (raw.startsWith("+")) return `+${digits}`
  return digits.length === 10 ? `+1${digits}` : `+${digits}`
}

export async function POST(request: Request) {
  let body: Record<string, unknown>
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 })
  }

  // Honeypot: real users never fill this hidden field.
  if (typeof body.company === "string" && body.company.length > 0) {
    return NextResponse.json({ ok: true })
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown"
  if (throttled(ip)) {
    return NextResponse.json({ error: "Too many attempts. Please try again later." }, { status: 429 })
  }

  // Step 2: optional details, authorized by the id returned from step 1.
  if (typeof body.id === "string") {
    if (!UUID_RE.test(body.id)) return NextResponse.json({ error: "Invalid request." }, { status: 400 })

    const name = typeof body.name === "string" ? body.name.trim().slice(0, 100) : ""
    const rawPhone = typeof body.phone === "string" ? body.phone.trim() : ""
    const phone = rawPhone ? normalizePhone(rawPhone) : null
    if (rawPhone && !phone) {
      return NextResponse.json({ error: "Please enter a valid phone number." }, { status: 400 })
    }
    const interest = typeof body.interest === "string" && INTERESTS.includes(body.interest) ? body.interest : null

    try {
      if (!(await updateDetails(body.id, { name: name || null, phone, interest }))) {
        return NextResponse.json({ error: "Invalid request." }, { status: 400 })
      }
    } catch (err) {
      console.error("[waitlist] details update failed", err)
      return NextResponse.json({ error: "Something went wrong. Please try again." }, { status: 500 })
    }

    const summary = [name && `Name: ${name}`, phone && `Phone: ${phone}`, interest && `Interest: ${interest}`]
      .filter(Boolean)
      .join("\n")
    if (summary) await notify("Waitlist details added", summary)
    return NextResponse.json({ ok: true })
  }

  // Step 1: join with an email.
  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : ""
  if (email.length > 254 || !EMAIL_RE.test(email)) {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 })
  }

  // Also lands in the host's runtime logs as a backup record of every signup.
  console.log(`[waitlist] ${email}`)

  let id: string | null = null
  if (dbConfigured()) {
    try {
      id = await addSignup(email, placeOf(request))
      // Already on the list: no duplicate alert, and no id so nobody can edit someone else's entry.
      if (!id) return NextResponse.json({ ok: true })
    } catch (err) {
      console.error("[waitlist] database insert failed", err)
    }
  } else if (process.env.NODE_ENV === "production") {
    console.error("[waitlist] DATABASE_URL is not set; signup was only logged.")
  }

  await notify("New MaxForm waitlist signup", `${email} just joined the MaxForm waitlist.`)
  return NextResponse.json(id ? { ok: true, id } : { ok: true })
}
