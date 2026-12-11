const scans = [
  {
    label: "Looks",
    time: "30 sec",
    title: "Face scan",
    body: "Five reads of your face in one scan. Skin clarity, under-eye, texture and fullness each get a number, and the map shows exactly where on your face it came from.",
    points: ["Skin clarity", "Under-eye", "Texture", "Structure"],
  },
  {
    label: "Presence",
    time: "10 sec",
    title: "Voice scan",
    body: "Say a few lines out loud. Pace, filler words, pitch and how steady you sound, measured the same way every time so you can see it move.",
    points: ["Pace", "Filler words", "Pitch range", "Steadiness"],
  },
]

export function Features() {
  return (
    <section id="features" className="mx-auto max-w-5xl px-6 py-24">
      <h2 className="max-w-xl text-balance text-4xl font-black leading-[1.02] tracking-tighter sm:text-5xl">
        Two scans. One honest number each.
      </h2>
      <div className="mt-14 grid gap-px overflow-hidden rounded-[28px] bg-border md:grid-cols-2">
        {scans.map((s) => (
          <div key={s.title} className="bg-card p-8 md:p-10">
            <div className="flex items-baseline justify-between">
              <p className="text-sm font-semibold text-primary">{s.label}</p>
              <p className="font-mono text-xs text-muted-foreground">{s.time}</p>
            </div>
            <h3 className="mt-8 text-2xl font-bold tracking-tight">{s.title}</h3>
            <p className="mt-3 leading-relaxed text-muted-foreground">{s.body}</p>
            <ul className="mt-8 flex flex-wrap gap-2">
              {s.points.map((p) => (
                <li key={p} className="rounded-full border border-border px-3 py-1 text-sm text-foreground/80">
                  {p}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
