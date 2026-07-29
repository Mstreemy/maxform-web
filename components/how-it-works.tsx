import { PhoneMockup } from "@/components/phone-mockup"
import { SCREENSHOTS } from "@/lib/constants"

const steps = [
  {
    step: "01",
    title: "Scan and get your baseline",
    body: "Run a quick face scan and presence check to lock in your starting Appearance and Presence scores.",
  },
  {
    step: "02",
    title: "Follow your daily routine",
    body: "Two fast check-ins a day keep your score current and build your streak. Small reps, real momentum.",
  },
  {
    step: "03",
    title: "Track, rank, and share",
    body: "Watch your form trend upward, climb the rankings, and share your stats card to stay accountable.",
  },
]

export function HowItWorks() {
  return (
    <section id="how" className="bg-secondary/50">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 md:grid-cols-2 md:py-28">
        <div className="order-2 flex justify-center md:order-1">
          <PhoneMockup src={SCREENSHOTS.profile} alt="MaxForm profile screen with a shareable stats card" tilt="right" />
        </div>

        <div className="order-1 md:order-2">
          <h2 className="text-balance font-display text-3xl font-bold tracking-tight sm:text-4xl">
            Simple loop. Compounding results.
          </h2>
          <p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">
            No overwhelming programs. Just a tight daily loop that keeps you moving forward.
          </p>

          <ol className="mt-10 space-y-8">
            {steps.map((s) => (
              <li key={s.step} className="flex gap-5">
                <span className="font-display text-2xl font-bold text-primary/40">{s.step}</span>
                <div>
                  <h3 className="font-display text-lg font-semibold">{s.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
