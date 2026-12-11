import { FACE } from "@/lib/face-lines"

const marks = [
  { x: 94, y: 222 },
  { x: 198, y: 194 },
  { x: 159, y: 103 },
]

export function FaceDraw() {
  return (
    <div className="relative mx-auto aspect-[300/380] w-full">
      <svg viewBox="0 0 300 380" fill="none" strokeLinecap="round" strokeLinejoin="round" className="absolute inset-0 h-full w-full" aria-hidden="true">
        {FACE.outline.map((d, i) => (
          <path key={`o${i}`} d={d} pathLength={1} className="draw" stroke="#fff" strokeOpacity={0.9} strokeWidth={1.3} style={{ animationDelay: "0.1s", animationDuration: "1.6s" }} />
        ))}
        {FACE.index.map((d, i) => (
          <path key={`i${i}`} d={d} pathLength={1} className="draw" stroke="#fff" strokeOpacity={0.7} strokeWidth={1} style={{ animationDelay: `${0.5 + i * 0.18}s` }} />
        ))}
        {FACE.minor.map((d, i) => (
          <path key={`m${i}`} d={d} pathLength={1} className="draw" stroke="#fff" strokeOpacity={0.32} strokeWidth={0.7} style={{ animationDelay: `${0.8 + i * 0.07}s` }} />
        ))}
        {marks.map((m, i) => (
          <g key={i} className="pop" style={{ animationDelay: `${2.3 + i * 0.16}s`, transformOrigin: `${m.x}px ${m.y}px` }}>
            <circle cx={m.x} cy={m.y} r={13} fill="#ff6a2b" fillOpacity={0.22} className="pulse" style={{ transformOrigin: `${m.x}px ${m.y}px`, animationDelay: `${3 + i * 0.5}s` }} />
            <circle cx={m.x} cy={m.y} r={5} fill="#ff6a2b" />
          </g>
        ))}
      </svg>
    </div>
  )
}
