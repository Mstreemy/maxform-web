import { ScanFace, AudioLines, CalendarCheck, MessageCircle, Trophy, TrendingUp } from "lucide-react"

const features = [
  {
    icon: ScanFace,
    title: "Face scan",
    body: "Get an objective Appearance score from a quick face scan. Track how it moves over time, not just how you feel.",
  },
  {
    icon: AudioLines,
    title: "Presence analysis",
    body: "Measure how you come across — voice, energy, and delivery — and turn charisma into something you can train.",
  },
  {
    icon: CalendarCheck,
    title: "Daily routine",
    body: "Two quick check-ins keep your score current. Build streaks and stay consistent with a routine that adapts to you.",
  },
  {
    icon: MessageCircle,
    title: "AI mentor",
    body: "Ask anything and get personalized guidance based on your scores, so every session pushes your form higher.",
  },
  {
    icon: Trophy,
    title: "Rankings & friends",
    body: "See where you rank, add friends, and share a clean stats card to keep each other accountable.",
  },
  {
    icon: TrendingUp,
    title: "Progress you can see",
    body: "Watch Appearance and Presence trend upward with clear deltas after every check-in. No guessing.",
  },
]

export function Features() {
  return (
    <section id="features" className="mx-auto max-w-6xl px-5 py-20 md:py-28">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-balance font-display text-3xl font-bold tracking-tight sm:text-4xl">
          Everything you need to level up your form
        </h2>
        <p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">
          MaxForm treats self-improvement like training data — measurable, trackable, and built to compound.
        </p>
      </div>

      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((feature) => (
          <div
            key={feature.title}
            className="group rounded-2xl border border-border bg-card p-6 transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <feature.icon className="h-6 w-6" aria-hidden="true" />
            </div>
            <h3 className="mt-5 font-display text-lg font-semibold">{feature.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{feature.body}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
