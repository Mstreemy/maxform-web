import { Pool } from "pg"

export type WaitlistEntry = {
  id: string
  email: string
  name: string | null
  phone: string | null
  interest: string | null
  status: "waiting" | "invited"
  country: string | null
  region: string | null
  city: string | null
  lat: number | null
  lng: number | null
  created_at: Date
  invited_at: Date | null
}

const globalForPool = globalThis as unknown as { waitlistPool?: Pool; waitlistReady?: Promise<void> }

export function dbConfigured() {
  return Boolean(process.env.DATABASE_URL)
}

function pool() {
  if (!globalForPool.waitlistPool) {
    globalForPool.waitlistPool = new Pool({
      connectionString: process.env.DATABASE_URL,
      max: 3,
      // Hosted Postgres (Neon, Supabase) requires TLS; local dev databases don't.
      ssl: /localhost|127\.0\.0\.1/.test(process.env.DATABASE_URL ?? "") ? false : { rejectUnauthorized: false },
    })
  }
  return globalForPool.waitlistPool
}

// Creates the table on first use so there is no separate migration step.
async function ready() {
  globalForPool.waitlistReady ??= pool()
    .query(
      `CREATE TABLE IF NOT EXISTS waitlist (
        id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        email text NOT NULL UNIQUE,
        name text,
        phone text,
        interest text,
        status text NOT NULL DEFAULT 'waiting',
        created_at timestamptz NOT NULL DEFAULT now(),
        invited_at timestamptz
      );
      ALTER TABLE waitlist ADD COLUMN IF NOT EXISTS country text;
      ALTER TABLE waitlist ADD COLUMN IF NOT EXISTS region text;
      ALTER TABLE waitlist ADD COLUMN IF NOT EXISTS city text;
      ALTER TABLE waitlist ADD COLUMN IF NOT EXISTS lat double precision;
      ALTER TABLE waitlist ADD COLUMN IF NOT EXISTS lng double precision`,
    )
    .then(() => undefined)
    .catch((err) => {
      globalForPool.waitlistReady = undefined
      throw err
    })
  return globalForPool.waitlistReady
}

/** Returns the new row's id, or null if the email was already on the list. */
export type Place = { country: string | null; region: string | null; city: string | null; lat: number | null; lng: number | null }

export async function addSignup(email: string, place: Place): Promise<string | null> {
  await ready()
  const { rows } = await pool().query<{ id: string }>(
    "INSERT INTO waitlist (email, country, region, city, lat, lng) VALUES ($1, $2, $3, $4, $5, $6) ON CONFLICT (email) DO NOTHING RETURNING id",
    [email, place.country, place.region, place.city, place.lat, place.lng],
  )
  return rows[0]?.id ?? null
}

export async function updateDetails(
  id: string,
  details: { name: string | null; phone: string | null; interest: string | null },
) {
  await ready()
  const { rowCount } = await pool().query(
    "UPDATE waitlist SET name = $2, phone = $3, interest = $4 WHERE id = $1",
    [id, details.name, details.phone, details.interest],
  )
  return (rowCount ?? 0) > 0
}

export async function listSignups(): Promise<WaitlistEntry[]> {
  await ready()
  const { rows } = await pool().query<WaitlistEntry>("SELECT * FROM waitlist ORDER BY created_at DESC")
  return rows
}

export async function getSignup(id: string): Promise<WaitlistEntry | null> {
  await ready()
  const { rows } = await pool().query<WaitlistEntry>("SELECT * FROM waitlist WHERE id = $1", [id])
  return rows[0] ?? null
}

export async function markInvited(id: string) {
  await ready()
  await pool().query("UPDATE waitlist SET status = 'invited', invited_at = now() WHERE id = $1", [id])
}

export async function markManyInvited(ids: string[]) {
  if (ids.length === 0) return
  await ready()
  await pool().query("UPDATE waitlist SET status = 'invited', invited_at = now() WHERE id = ANY($1::uuid[])", [ids])
}

export async function markWaiting(id: string) {
  await ready()
  await pool().query("UPDATE waitlist SET status = 'waiting', invited_at = NULL WHERE id = $1", [id])
}

export async function deleteSignup(id: string) {
  await ready()
  await pool().query("DELETE FROM waitlist WHERE id = $1", [id])
}
