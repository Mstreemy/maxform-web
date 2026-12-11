import { isAdmin } from "@/lib/admin-auth"
import { dbConfigured, listSignups } from "@/lib/db"
import { applyFilters, readFilters } from "@/lib/filters"

export const dynamic = "force-dynamic"

// Prefixing a quote stops spreadsheets from running user-supplied text as a formula.
function cell(value: unknown) {
  let s = value instanceof Date ? value.toISOString() : String(value ?? "")
  if (/^[=+\-@\t\r]/.test(s) && !/^\+\d+$/.test(s)) s = `'${s}`
  return `"${s.replace(/"/g, '""')}"`
}

export async function GET(request: Request) {
  if (!(await isAdmin())) return new Response("Unauthorized", { status: 401 })
  if (!dbConfigured()) return new Response("DATABASE_URL is not set", { status: 500 })

  const rows = applyFilters(await listSignups(), readFilters(new URL(request.url).searchParams))
  const header = ["email", "name", "phone", "interest", "country", "region", "city", "status", "created_at", "invited_at"]
  const csv = [header.join(",")]
    .concat(rows.map((r) => header.map((h) => cell(r[h as keyof typeof r])).join(",")))
    .join("\n")

  return new Response(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="maxform-waitlist.csv"',
      "Cache-Control": "no-store",
    },
  })
}
