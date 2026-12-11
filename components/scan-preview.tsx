const marks = [
  { n: 1, x: "31%", y: "58%" },
  { n: 2, x: "66%", y: "51%" },
  { n: 3, x: "53%", y: "27%" },
]

export function ScanPreview() {
  return (
    <div className="w-full max-w-[380px]">
      <div className="relative overflow-hidden rounded-[28px] bg-card px-10 pb-8 pt-10">
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-1/3 mx-auto h-56 w-56 rounded-full bg-primary/15 blur-3xl" />
        <div className="relative mx-auto aspect-[300/380] w-full max-w-[260px]">
          <img src="/face-map.svg" alt="" className="absolute inset-0 h-full w-full" />
          {marks.map((m) => (
            <span
              key={m.n}
              className="absolute flex h-6 w-6 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-primary font-mono text-[11px] text-primary-foreground"
              style={{ left: m.x, top: m.y }}
            >
              {m.n}
            </span>
          ))}
        </div>
      </div>
      <div className="mt-6 flex items-center gap-5 px-1">
        <div className="shrink-0">
          <p className="text-6xl font-black leading-none tracking-tighter">7.4</p>
          <p className="mt-1.5 font-mono text-sm text-[#5fd48a]">+0.5</p>
        </div>
        <p className="text-lg font-bold leading-snug">Clearer skin than 9 days ago. Skin texture is next.</p>
      </div>
    </div>
  )
}
