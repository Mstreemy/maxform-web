import { NextResponse } from "next/server"

export const runtime = "nodejs"

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const WINDOW_MS = 10 * 60 * 1000
const MAX_PER_WINDOW = 5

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

export async function POST(request: Request) {
  let body: { email?: unknown; company?: unknown }
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 })
  }

  // Honeypot: real users never fill this hidden field.
  if (typeof body.company === "string" && body.company.length > 0) {
    return NextResponse.json({ ok: true })
  }

  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : ""
  if (email.length > 254 || !EMAIL_RE.test(email)) {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 })
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown"
  if (throttled(ip)) {
    return NextResponse.json({ error: "Too many attempts. Please try again later." }, { status: 429 })
  }

  // Also lands in the host's runtime logs as a backup record of every signup.
  console.log(`[waitlist] ${email}`)

  // Phone message via a Telegram bot (set up with @BotFather).
  const tgToken = process.env.TELEGRAM_BOT_TOKEN
  const tgChat = process.env.TELEGRAM_CHAT_ID
  if (tgToken && tgChat) {
    try {
      const res = await fetch(`https://api.telegram.org/bot${tgToken}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chat_id: tgChat, text: `New MaxForm waitlist signup: ${email}` }),
        signal: AbortSignal.timeout(5000),
      })
      if (!res.ok) console.error("[waitlist] Telegram error", res.status, await res.text())
    } catch {
      console.error("[waitlist] Telegram request failed")
    }
  }

  // Phone push via ntfy.sh. The topic name acts as the secret, so keep it unguessable.
  const ntfyTopic = process.env.NTFY_TOPIC
  if (ntfyTopic) {
    try {
      const res = await fetch(`https://ntfy.sh/${encodeURIComponent(ntfyTopic)}`, {
        method: "POST",
        headers: { Title: "New MaxForm waitlist signup", Tags: "tada" },
        body: email,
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

  if (!apiKey || to.length === 0) {
    if (process.env.NODE_ENV === "production") {
      console.error("[waitlist] RESEND_API_KEY or WAITLIST_NOTIFY_TO is not set; signup was only logged.")
    }
    return NextResponse.json({ ok: true })
  }

  // One request per recipient so a rejected address (e.g. an SMS gateway on an
  // unverified domain) can't block the others. The visitor's signup still succeeded
  // and is in the logs, so notification failures are logged, not shown to them.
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
            subject: `New MaxForm waitlist signup: ${email}`,
            text: `${email} just joined the MaxForm waitlist.`,
            html: `<p><strong>${escapeHtml(email)}</strong> just joined the MaxForm waitlist.</p>`,
          }),
        })
        if (!res.ok) console.error(`[waitlist] Resend error for ${recipient}`, res.status, await res.text())
      } catch (err) {
        console.error(`[waitlist] Resend request failed for ${recipient}`, err)
      }
    }),
  )

  return NextResponse.json({ ok: true })
}
