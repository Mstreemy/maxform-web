import type { WaitlistEntry } from "@/lib/db"
import { phonePlace } from "@/lib/phone-place"

export const FILTER_KEYS = ["status", "country", "region", "city", "area", "interest", "phone", "from", "to", "q", "area_shape"] as const
export type Filters = Partial<Record<(typeof FILTER_KEYS)[number], string>>

export function readFilters(source: URLSearchParams | FormData | Record<string, string | undefined>): Filters {
  const get = (k: string) =>
    source instanceof URLSearchParams || source instanceof FormData ? source.get(k) : source[k]
  const out: Filters = {}
  for (const key of FILTER_KEYS) {
    const value = String(get(key) ?? "").trim()
    if (value) out[key] = value
  }
  return out
}

const same = (a: string | null | undefined, b: string) => (a ?? "").toLowerCase() === b.toLowerCase()

export function parseShape(value: string | undefined): [number, number][] | null {
  if (!value) return null
  const points = value
    .split(";")
    .map((pair) => pair.split(",").map(Number) as [number, number])
    .filter(([lat, lng]) => Number.isFinite(lat) && Number.isFinite(lng))
  return points.length >= 3 ? points : null
}

export function insideShape(lat: number, lng: number, shape: [number, number][]) {
  let inside = false
  for (let i = 0, j = shape.length - 1; i < shape.length; j = i++) {
    const [yi, xi] = shape[i]
    const [yj, xj] = shape[j]
    if (yi > lat !== yj > lat && lng < ((xj - xi) * (lat - yi)) / (yj - yi) + xi) inside = !inside
  }
  return inside
}

export function applyFilters(entries: WaitlistEntry[], f: Filters) {
  const shape = parseShape(f.area_shape)
  const from = f.from ? new Date(`${f.from}T00:00:00`) : null
  const to = f.to ? new Date(`${f.to}T23:59:59`) : null
  return entries.filter((e) => {
    const phone = phonePlace(e.phone)
    if (f.status && f.status !== "all" && e.status !== f.status) return false
    if (f.country && !same(e.country, f.country) && !(phone?.country ?? "").toUpperCase().includes(f.country.toUpperCase())) return false
    if (f.region && !same(e.region, f.region)) return false
    if (f.city && !(e.city ?? "").toLowerCase().includes(f.city.toLowerCase())) return false
    if (f.area && phone?.area !== f.area) return false
    if (f.interest && !same(e.interest, f.interest)) return false
    if (f.phone === "yes" && !e.phone) return false
    if (f.phone === "no" && e.phone) return false
    if (from && e.created_at < from) return false
    if (to && e.created_at > to) return false
    if (shape && (e.lat == null || e.lng == null || !insideShape(e.lat, e.lng, shape))) return false
    if (f.q) {
      const q = f.q.toLowerCase()
      if (!e.email.includes(q) && !(e.name ?? "").toLowerCase().includes(q)) return false
    }
    return true
  })
}

export function filterQuery(f: Filters) {
  return new URLSearchParams(Object.entries(f).filter(([, v]) => v) as [string, string][]).toString()
}

export function tally(values: (string | null | undefined)[]) {
  const counts = new Map<string, number>()
  for (const v of values) if (v) counts.set(v, (counts.get(v) ?? 0) + 1)
  return [...counts.entries()].sort((a, b) => b[1] - a[1])
}
