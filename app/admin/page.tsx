import type { Metadata } from "next"
import { Wordmark } from "@/components/wordmark"
import { isAdmin } from "@/lib/admin-auth"
import { dbConfigured, listSignups } from "@/lib/db"
import { applyFilters, filterQuery, parseShape, readFilters, tally, FILTER_KEYS } from "@/lib/filters"
import { AdminMap } from "@/components/admin-map"
import { phonePlace } from "@/lib/phone-place"
import { INTERESTS } from "@/lib/constants"
import { bulkInvite, login, logout, removeSignup, sendInvite, setInvited } from "./actions"

export const metadata: Metadata = {
  title: "Waitlist admin — MaxForm",
  robots: { index: false, follow: false },
}

const btn =
  "inline-flex items-center rounded-lg border border-border bg-card px-3 py-1.5 text-xs font-medium transition-colors hover:bg-muted"

const dateFmt = new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeStyle: "short", timeZone: "America/Los_Angeles" })

const field = "w-full rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-foreground/30"

export default async function AdminPage({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const params = await searchParams
  const msg = params.msg
  const filters = readFilters(params)
  const filtering = Object.keys(filters).length > 0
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

  const all = dbConfigured() ? await listSignups() : []
  const entries = applyFilters(all, filters)
  const invited = entries.filter((e) => e.status === "invited").length
  const waitingMatches = entries.length - invited
  const topPlaces = tally(all.map((e) => (e.region ? `${e.region}, ${e.country}` : e.country))).slice(0, 8)
  const topAreas = tally(all.map((e) => phonePlace(e.phone)?.area)).slice(0, 8)
  const countries = tally(all.map((e) => e.country)).map(([c]) => c)
  const shape = parseShape(filters.area_shape)
  const { area_shape: _shape, ...rest } = filters
  const mapPoints = applyFilters(all, rest)
    .filter((e) => e.lat != null && e.lng != null)
    .map((e) => ({ lat: e.lat as number, lng: e.lng as number, waiting: e.status === "waiting" }))
  const unmapped = all.filter((e) => e.lat == null).length

  return (
    <main className="mx-auto max-w-5xl px-5 py-10">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <Wordmark />
          <span className="text-sm text-muted-foreground">Waitlist admin</span>
        </div>
        <div className="flex gap-2">
          <a href={`/admin/export${filtering ? `?${filterQuery(filters)}` : ""}`} className={btn}>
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
          [filtering ? "Matching" : "Total", entries.length],
          ["Waiting", waitingMatches],
          ["Invited", invited],
        ].map(([label, value]) => (
          <div key={label} className="rounded-2xl border border-border bg-card px-5 py-4">
            <p className="text-sm text-muted-foreground">{label}</p>
            <p className="mt-1 font-display text-3xl font-bold">{value}</p>
          </div>
        ))}
      </div>

      <form method="get" className="mt-8 rounded-2xl border border-border bg-card p-5">
        <div className="flex items-baseline justify-between">
          <p className="text-sm font-semibold">Filter</p>
          {filtering && (
            <a href="/admin" className="text-xs text-muted-foreground hover:text-foreground">
              Clear
            </a>
          )}
        </div>
        <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4">
          <select name="status" defaultValue={filters.status ?? "all"} className={field}>
            <option value="all">Any status</option>
            <option value="waiting">Waiting</option>
            <option value="invited">Invited</option>
          </select>
          <input name="country" list="countries" defaultValue={filters.country} placeholder="Country (US, GB…)" className={field} />
          <datalist id="countries">
            {countries.map((c) => (
              <option key={c} value={c} />
            ))}
          </datalist>
          <input name="region" defaultValue={filters.region} placeholder="State / region (CA, NY…)" className={field} />
          <input name="city" defaultValue={filters.city} placeholder="City" className={field} />
          <input name="area" defaultValue={filters.area} placeholder="Phone area code (415…)" inputMode="numeric" className={field} />
          <select name="interest" defaultValue={filters.interest ?? ""} className={field}>
            <option value="">Any interest</option>
            {INTERESTS.map((i) => (
              <option key={i} value={i}>
                {i}
              </option>
            ))}
          </select>
          <select name="phone" defaultValue={filters.phone ?? ""} className={field}>
            <option value="">Phone or not</option>
            <option value="yes">Has phone</option>
            <option value="no">No phone</option>
          </select>
          <input name="q" defaultValue={filters.q} placeholder="Search name or email" className={field} />
          <label className="text-xs text-muted-foreground">
            Joined from
            <input type="date" name="from" defaultValue={filters.from} className={`${field} mt-1`} />
          </label>
          <label className="text-xs text-muted-foreground">
            Joined to
            <input type="date" name="to" defaultValue={filters.to} className={`${field} mt-1`} />
          </label>
        </div>
        {filters.area_shape && <input type="hidden" name="area_shape" value={filters.area_shape} />}
        <button className="mt-4 rounded-lg bg-foreground px-4 py-2 text-sm font-semibold text-background">Apply</button>
        {(topPlaces.length > 0 || topAreas.length > 0) && (
          <div className="mt-5 space-y-2 border-t border-border pt-4 text-xs text-muted-foreground">
            {topPlaces.length > 0 && (
              <p>
                Top places:{" "}
                {topPlaces.map(([p, n]) => (
                  <span key={p} className="mr-3 text-foreground/80">
                    {p} <span className="text-muted-foreground">{n}</span>
                  </span>
                ))}
              </p>
            )}
            {topAreas.length > 0 && (
              <p>
                Top area codes:{" "}
                {topAreas.map(([a, n]) => (
                  <a key={a} href={`/admin?area=${a}`} className="mr-3 text-foreground/80 hover:text-foreground">
                    {a} <span className="text-muted-foreground">{n}</span>
                  </a>
                ))}
              </p>
            )}
          </div>
        )}
      </form>

      <AdminMap points={mapPoints} shape={shape} query={filterQuery(filters)} />
      {unmapped > 0 && (
        <p className="mt-2 px-1 text-xs text-muted-foreground">
          {unmapped} older signup{unmapped === 1 ? "" : "s"} joined before locations were saved and won&apos;t show on the map.
        </p>
      )}

      <form action={bulkInvite} className="mt-4 rounded-2xl border border-border bg-card p-5">
        {FILTER_KEYS.map((k) => filters[k] && <input key={k} type="hidden" name={k} value={filters[k]} />)}
        <p className="text-sm font-semibold">Bulk invite</p>
        <p className="mt-1 text-sm text-muted-foreground">
          {waitingMatches} waiting {filtering ? "match these filters" : "in total"}. Already-invited people are skipped.
        </p>
        <div className="mt-4 flex flex-wrap items-end gap-3">
          <label className="text-xs text-muted-foreground">
            Pick
            <select name="mode" defaultValue="random" className={`${field} mt-1 w-44`}>
              <option value="random">Random</option>
              <option value="oldest">Longest waiting</option>
              <option value="all">Everyone matching</option>
            </select>
          </label>
          <label className="text-xs text-muted-foreground">
            How many
            <input name="count" type="number" min={1} max={500} defaultValue={Math.min(25, Math.max(1, waitingMatches))} className={`${field} mt-1 w-28`} />
          </label>
          <label className="text-xs text-muted-foreground">
            Type SEND to confirm
            <input name="confirm" autoComplete="off" placeholder="SEND" className={`${field} mt-1 w-32`} />
          </label>
          <button
            disabled={waitingMatches === 0}
            className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:bg-primary/90 disabled:opacity-40"
          >
            Send invites
          </button>
        </div>
      </form>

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
                  {[
                    [e.city, e.region, e.country].filter(Boolean).join(", ") || null,
                    e.phone && `${e.phone}${phonePlace(e.phone)?.area ? ` (area ${phonePlace(e.phone)?.area})` : ""}`,
                    e.interest && `Wants: ${e.interest}`,
                    dateFmt.format(e.created_at),
                  ]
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
