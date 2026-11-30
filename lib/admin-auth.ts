import { createHmac, timingSafeEqual } from "node:crypto"
import { cookies } from "next/headers"

export const ADMIN_COOKIE = "mf_admin"

function sign(password: string) {
  return createHmac("sha256", password).update("maxform-admin-session").digest("hex")
}

export function passwordMatches(input: string) {
  const expected = process.env.ADMIN_PASSWORD
  if (!expected) return false
  const a = createHmac("sha256", "cmp").update(input).digest()
  const b = createHmac("sha256", "cmp").update(expected).digest()
  return timingSafeEqual(a, b)
}

export function sessionToken() {
  const password = process.env.ADMIN_PASSWORD
  return password ? sign(password) : null
}

export async function isAdmin() {
  const expected = sessionToken()
  if (!expected) return false
  const value = (await cookies()).get(ADMIN_COOKIE)?.value ?? ""
  const a = Buffer.from(value)
  const b = Buffer.from(expected)
  return a.length === b.length && timingSafeEqual(a, b)
}
