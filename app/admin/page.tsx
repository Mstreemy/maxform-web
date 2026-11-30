import type { Metadata } from "next"
import { Wordmark } from "@/components/wordmark"
import { isAdmin } from "@/lib/admin-auth"
import { dbConfigured, listSignups } from "@/lib/db"
import { login, logout, removeSignup, sendInvite, setInvited } from "./actions"

export const metadata: Metadata = {
  title: "Waitlist admin — MaxForm",
  robots: { index: false, follow: false },
}

const btn =
  "inline-flex items-center rounded-lg border border-border bg-card px-3 py-1.5 text-xs font-medium transition-colors hover:bg-muted"

const dateFmt = new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeStyle: "short", timeZone: "America/Los_Angeles" })

export default async function AdminPage({ searchParams }: { searchParams: Promise<{ msg?: string }> }) {
  const { msg } = await searchParams
  const authed = await isAdmin()

  if (!authed) {
    return (
      <main className="flex min-h-screen items-center justify-center px-5">
        <form action={login} className="w-full max-w-sm rounded-2xl border border-border bg-card p-8 shadow-sm">
          <Wordmark />
          <h1 className="mt-6 font-display text-xl font-semibold">Waitlist admin</h1>
          {!process.env.ADMIN_PASSWORD && (
            <p className="mt-3 text-sm text-destructive">ADMIN_PASSWORD is not set on the server.</p>
          )}
          <label htmlFor="password" className="sr-only">
            Password
          </label>
          <input
            id="password"
            name="password"
            type="password"
            required
            autoFocus
            autoComplete="current-password"
            placeholder="Password"
            className="mt-4 w-full rounded-xl border border-border bg-background px-4 py-3 outline-none focus:ring-4 focus:ring-primary/15"
          />
          {msg && <p className="mt-3 text-sm text-destructive">{msg}</p>}
          <button className="mt-4 w-full rounded-xl bg-primary px-4 py-3 font-semibold text-primary-foreground hover:bg-primary/90">
            Sign in
          </button>
        </form>
      </main>
    )
  }

  const entries = dbConfigured() ? await listSignups() : []
  const invited = entries.filter((e) => e.status === "invited").length

  return (
    <main className="mx-auto max-w-5xl px-5 py-10">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <Wordmark />
          <span className="text-sm text-muted-foreground">Waitlist admin</span>
        </div>
        <div className="flex gap-2">
          <a href="/admin/export" className={btn}>
            Export CSV
          </a>
          <form action={logout}>
            <button className={btn}>Sign out</button>
          </form>
        </div>
      </div>

      {msg && (
        <p role="status" className="mt-6 rounded-xl border border-primary/20 bg-primary/5 px-4 py-3 text-sm">
          {msg}
        </p>
      )}
      {!dbConfigured() && (
        <p className="mt-6 rounded-xl border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm text-destructive">
          DATABASE_URL is not set, so signups are not being stored. See .env.example.
        </p>
      )}

      <div className="mt-8 grid grid-cols-3 gap-3">
        {[
          ["Total", entries.length],
          ["Waiting", entries.length - invited],
          ["Invited", invited],
        ].map(([label, value]) => (
          <div key={label} className="rounded-2xl border border-border bg-card px-5 py-4">
            <p className="text-sm text-muted-foreground">{label}</p>
            <p className="mt-1 font-display text-3xl font-bold">{value}</p>
          </div>
        ))}
      </div>

      <ul className="mt-8 space-y-3">
        {entries.length === 0 && (
          <li className="rounded-2xl border border-dashed border-border px-5 py-10 text-center text-sm text-muted-foreground">
            No signups yet.
          </li>
        )}
        {entries.map((e) => (
          <li key={e.id} className="rounded-2xl border border-border bg-card p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="truncate font-semibold">{e.name ?? e.email}</p>
                {e.name && <p className="truncate text-sm text-muted-foreground">{e.email}</p>}
                <p className="mt-1 text-sm text-muted-foreground">
                  {[e.phone, e.interest && `Wants: ${e.interest}`, dateFmt.format(e.created_at)]
                    .filter(Boolean)
                    .join(" · ")}
                </p>
              </div>
              <span
                className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                  e.status === "invited" ? "bg-primary/10 text-primary" : "bg-secondary text-secondary-foreground"
                }`}
              >
                {e.status === "invited" && e.invited_at ? `Invited ${dateFmt.format(e.invited_at)}` : "Waiting"}
              </span>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-2">
              <form action={sendInvite}>
                <input type="hidden" name="id" value={e.id} />
                <button className="inline-flex items-center rounded-lg bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground hover:bg-primary/90">
                  {e.status === "invited" ? "Resend invite" : "Send invite"}
                </button>
              </form>
              <a href={`mailto:${e.email}`} className={btn}>
                Email
              </a>
              {e.phone && (
                <>
                  <a href={`sms:${e.phone}`} className={btn}>
                    Text
                  </a>
                  <a href={`tel:${e.phone}`} className={btn}>
                    Call
                  </a>
                </>
              )}
              <form action={setInvited}>
                <input type="hidden" name="id" value={e.id} />
                <input type="hidden" name="invited" value={String(e.status !== "invited")} />
                <button className={btn}>{e.status === "invited" ? "Mark waiting" : "Mark invited"}</button>
              </form>
              <details className="ml-auto">
                <summary className={`${btn} cursor-pointer list-none text-destructive`}>Delete</summary>
                <form action={removeSignup} className="mt-2">
                  <input type="hidden" name="id" value={e.id} />
                  <button className="rounded-lg bg-destructive px-3 py-1.5 text-xs font-semibold text-white">
                    Confirm delete
                  </button>
                </form>
              </details>
            </div>
          </li>
        ))}
      </ul>
    </main>
  )
}
