const plan = [
  { day: "Mon", tip: "SPF 30 every morning, even indoors", source: "AAD" },
  { day: "Wed", tip: "Cut late screens 30 min before bed", source: "Sleep Foundation" },
  { day: "Fri", tip: "Pause instead of saying um", source: "Toastmasters" },
]

export function HowItWorks() {
  return (
    <section id="how" className="mx-auto max-w-5xl px-6 py-24">
      <div className="grid items-start gap-14 md:grid-cols-2">
        <div>
          <h2 className="text-balance text-4xl font-black leading-[1.02] tracking-tighter sm:text-5xl">
            A short plan. Every tip sourced.
          </h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-muted-foreground">
            Your plan targets whatever scored lowest, a few minutes a day. No miracle claims. If a tip can&apos;t point to
            a real source, it isn&apos;t in the app.
          </p>
          <p className="mt-6 max-w-md leading-relaxed text-muted-foreground">
            Your score is the middle of your last few scans, so one bad photo can&apos;t tank it and one good one
            can&apos;t fake it.
          </p>
        </div>
        <ol className="divide-y divide-border rounded-[28px] bg-card">
          {plan.map((p) => (
            <li key={p.day} className="flex items-start gap-5 px-7 py-6">
              <span className="w-9 shrink-0 pt-0.5 font-mono text-xs uppercase text-muted-foreground">{p.day}</span>
              <div>
                <p className="font-semibold leading-snug">{p.tip}</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Source: <span className="text-foreground/80">{p.source}</span>
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
