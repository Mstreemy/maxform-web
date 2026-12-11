"use server"

import { cookies } from "next/headers"
import { redirect } from "next/navigation"
import { revalidatePath } from "next/cache"
import { ADMIN_COOKIE, isAdmin, passwordMatches, sessionToken } from "@/lib/admin-auth"
import { deleteSignup, getSignup, listSignups, markInvited, markManyInvited, markWaiting, type WaitlistEntry } from "@/lib/db"
import { applyFilters, filterQuery, readFilters } from "@/lib/filters"

function back(msg?: string, query = ""): never {
  const params = new URLSearchParams(query)
  if (msg) params.set("msg", msg)
  const qs = params.toString()
  redirect(qs ? `/admin?${qs}` : "/admin")
}

function inviteText(entry: WaitlistEntry, link: string) {
  const greeting = entry.name ? `Hi ${entry.name.split(" ")[0]},` : "Hi,"
  return [
    greeting,
    "",
    "You're in. Your spot on the MaxForm beta is ready.",
    "",
    "1. Install TestFlight from the App Store if you don't have it.",
    `2. Open this invite link on your iPhone: ${link}`,
    "3. Install MaxForm, sign in with Apple, and run your first scan.",
    "",
    "This invite is just for you, so please don't share the link.",
    "",
    "The MaxForm team",
  ].join("\n")
}

function inviteMessage(entry: WaitlistEntry, link: string) {
  return {
    from: process.env.WAITLIST_FROM ?? "MaxForm <onboarding@resend.dev>",
    to: entry.email,
    subject: "You're in: your MaxForm invite",
    text: inviteText(entry, link),
  }
}

async function requireAdmin() {
  if (!(await isAdmin())) redirect("/admin")
}

export async function login(formData: FormData) {
  const password = String(formData.get("password") ?? "")
  const token = sessionToken()
  if (!token || !passwordMatches(password)) {
    // Slows down password guessing.
    await new Promise((r) => setTimeout(r, 1000))
    back("Incorrect password.")
  }
  ;(await cookies()).set(ADMIN_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/admin",
    maxAge: 60 * 60 * 24 * 14,
  })
  back()
}

export async function logout() {
  ;(await cookies()).delete({ name: ADMIN_COOKIE, path: "/admin" })
  back()
}

export async function sendInvite(formData: FormData) {
  await requireAdmin()
  const entry = await getSignup(String(formData.get("id") ?? ""))
  if (!entry) back("Signup not found.")

  const apiKey = process.env.RESEND_API_KEY
  const link = process.env.TESTFLIGHT_URL
  if (!apiKey || !link) back("Set RESEND_API_KEY and TESTFLIGHT_URL in your environment to send invites.")

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify(inviteMessage(entry, link)),
  })
  if (!res.ok) {
    console.error("[admin] invite email failed", res.status, await res.text())
    back(`Could not email ${entry.email}. Check the logs.`)
  }

  await markInvited(entry.id)
  revalidatePath("/admin")
  back(`Invite sent to ${entry.email}.`)
}

export async function setInvited(formData: FormData) {
  await requireAdmin()
  const id = String(formData.get("id") ?? "")
  if (formData.get("invited") === "true") await markInvited(id)
  else await markWaiting(id)
  revalidatePath("/admin")
  back()
}

export async function removeSignup(formData: FormData) {
  await requireAdmin()
  await deleteSignup(String(formData.get("id") ?? ""))
  revalidatePath("/admin")
  back("Signup deleted.")
}

function shuffle<T>(items: T[]) {
  const out = [...items]
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[out[i], out[j]] = [out[j], out[i]]
  }
  return out
}

export async function bulkInvite(formData: FormData) {
  await requireAdmin()
  const filters = readFilters(formData)
  const query = filterQuery(filters)
  if (String(formData.get("confirm") ?? "").trim().toUpperCase() !== "SEND") back("Type SEND to confirm a bulk invite.", query)

  const apiKey = process.env.RESEND_API_KEY
  const link = process.env.TESTFLIGHT_URL
  if (!apiKey || !link) back("Set RESEND_API_KEY and TESTFLIGHT_URL in your environment to send invites.", query)

  const pool = applyFilters(await listSignups(), { ...filters, status: "waiting" })
  const mode = String(formData.get("mode") ?? "random")
  const count = Math.max(1, Math.min(500, Number(formData.get("count")) || pool.length))
  const ordered = mode === "oldest" ? [...pool].sort((a, b) => +a.created_at - +b.created_at) : shuffle(pool)
  const picked = mode === "all" ? pool : ordered.slice(0, count)
  if (picked.length === 0) back("Nobody waiting matches those filters.", query)

  const sent: string[] = []
  for (let i = 0; i < picked.length; i += 100) {
    const chunk = picked.slice(i, i + 100)
    const res = await fetch("https://api.resend.com/emails/batch", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify(chunk.map((e) => inviteMessage(e, link))),
    })
    if (!res.ok) {
      console.error("[admin] bulk invite failed", res.status, await res.text())
      break
    }
    sent.push(...chunk.map((e) => e.id))
  }

  await markManyInvited(sent)
  revalidatePath("/admin")
  const failed = picked.length - sent.length
  back(failed ? `Invited ${sent.length}. ${failed} failed, check the logs.` : `Invited ${sent.length} people.`, query)
}
