"use client"

import "leaflet/dist/leaflet.css"
import { useEffect, useRef, useState } from "react"
import { useRouter } from "next/navigation"
import type { Map as LeafletMap, LayerGroup, Polyline, Polygon } from "leaflet"

type Point = { lat: number; lng: number; waiting: boolean }

export function AdminMap({ points, shape, query }: { points: Point[]; shape: [number, number][] | null; query: string }) {
  const router = useRouter()
  const box = useRef<HTMLDivElement>(null)
  const map = useRef<LeafletMap | null>(null)
  const dots = useRef<LayerGroup | null>(null)
  const sketch = useRef<{ line: Polyline | null; area: Polygon | null }>({ line: null, area: null })
  const [drawing, setDrawing] = useState(false)
  const [draft, setDraft] = useState<[number, number][]>([])

  useEffect(() => {
    let cancelled = false
    import("leaflet").then((L) => {
      if (cancelled || !box.current || map.current) return
      const m = L.map(box.current, { zoomControl: true, attributionControl: true, worldCopyJump: true }).setView([39, -98], 3)
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "&copy; OpenStreetMap contributors",
        maxZoom: 18,
        className: "dark-tiles",
      }).addTo(m)
      map.current = m
      dots.current = L.layerGroup().addTo(m)
      for (const p of points) {
        L.circleMarker([p.lat, p.lng], {
          radius: 5,
          weight: 0,
          fillOpacity: 0.85,
          fillColor: p.waiting ? "#ff6a2b" : "#8e8e93",
        }).addTo(dots.current)
      }
      if (shape) {
        sketch.current.area = L.polygon(shape, { color: "#ff6a2b", weight: 2, fillOpacity: 0.12 }).addTo(m)
        m.fitBounds(sketch.current.area.getBounds(), { padding: [30, 30] })
      } else if (points.length > 0) {
        m.fitBounds(L.latLngBounds(points.map((p) => [p.lat, p.lng])), { padding: [40, 40], maxZoom: 8 })
      }
    })
    return () => {
      cancelled = true
      map.current?.remove()
      map.current = null
    }
  }, [points, shape])

  useEffect(() => {
    const m = map.current
    if (!m || !drawing) return
    m.doubleClickZoom.disable()
    m.getContainer().style.cursor = "crosshair"
    const add = (e: { latlng: { lat: number; lng: number } }) =>
      setDraft((d) => [...d, [Math.round(e.latlng.lat * 1000) / 1000, Math.round(e.latlng.lng * 1000) / 1000]])
    m.on("click", add)
    return () => {
      m.off("click", add)
      m.doubleClickZoom.enable()
      m.getContainer().style.cursor = ""
    }
  }, [drawing])

  useEffect(() => {
    import("leaflet").then((L) => {
      const m = map.current
      if (!m) return
      sketch.current.line?.remove()
      sketch.current.line = draft.length > 0 ? L.polyline(draft, { color: "#ff6a2b", weight: 2, dashArray: "4 6" }).addTo(m) : null
    })
  }, [draft])

  function go(area: [number, number][] | null) {
    const params = new URLSearchParams(query)
    params.delete("area_shape")
    if (area) params.set("area_shape", area.map(([a, b]) => `${a},${b}`).join(";"))
    const qs = params.toString()
    router.push(qs ? `/admin?${qs}` : "/admin")
  }

  function finish() {
    if (draft.length < 3) return
    setDrawing(false)
    go(draft)
    setDraft([])
  }

  return (
    <div className="mt-4 overflow-hidden rounded-2xl border border-border bg-card">
      <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
        <div>
          <p className="text-sm font-semibold">Map</p>
          <p className="text-xs text-muted-foreground">
            {drawing
              ? `Click to drop points around the area (${draft.length} so far), then Done.`
              : shape
                ? "Showing people inside your drawn area. Bulk invite uses it too."
                : "Orange is waiting, grey is invited. Draw an area to pick people inside it."}
          </p>
        </div>
        <div className="flex gap-2">
          {drawing ? (
            <>
              <button type="button" onClick={() => setDraft((d) => d.slice(0, -1))} className="rounded-lg border border-border px-3 py-1.5 text-xs font-medium hover:bg-muted">
                Undo
              </button>
              <button type="button" onClick={() => { setDrawing(false); setDraft([]) }} className="rounded-lg border border-border px-3 py-1.5 text-xs font-medium hover:bg-muted">
                Cancel
              </button>
              <button type="button" onClick={finish} disabled={draft.length < 3} className="rounded-lg bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground disabled:opacity-40">
                Done
              </button>
            </>
          ) : (
            <>
              {shape && (
                <button type="button" onClick={() => go(null)} className="rounded-lg border border-border px-3 py-1.5 text-xs font-medium hover:bg-muted">
                  Clear area
                </button>
              )}
              <button type="button" onClick={() => setDrawing(true)} className="rounded-lg bg-foreground px-3 py-1.5 text-xs font-semibold text-background">
                {shape ? "Redraw area" : "Draw area"}
              </button>
            </>
          )}
        </div>
      </div>
      <div ref={box} className="h-[420px] w-full" />
    </div>
  )
}
