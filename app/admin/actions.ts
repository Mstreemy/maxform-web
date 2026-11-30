"use server"

import { cookies } from "next/headers"
import { redirect } from "next/navigation"
import { revalidatePath } from "next/cache"
import { ADMIN_COOKIE, isAdmin, passwordMatches, sessionToken } from "@/lib/admin-auth"
import { deleteSignup, getSignup, markInvited, markWaiting } from "@/lib/db"

function back(msg?: string): never {
  redirect(msg ? `/admin?msg=${encodeURIComponent(msg)}` : "/admin")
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

  const greeting = entry.name ? `Hi ${entry.name.split(" ")[0]},` : "Hi,"
  const text = [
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

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.WAITLIST_FROM ?? "MaxForm <onboarding@resend.dev>",
      to: entry.email,
      subject: "You're in: your MaxForm invite",
      text,
    }),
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
