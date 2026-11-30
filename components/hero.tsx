import { Lock } from "lucide-react"
import { WaitlistForm } from "@/components/waitlist-form"
import { PhoneMockup } from "@/components/phone-mockup"
import { SCREENSHOTS } from "@/lib/constants"

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      {/* soft brand glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-[500px] w-[900px] -translate-x-1/2 rounded-full bg-primary/10 blur-3xl"
      />
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-20 pt-16 md:grid-cols-2 md:pt-24">
        <div className="flex flex-col items-start gap-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-medium text-muted-foreground">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            Private beta · Invite only
          </span>
          <h1 className="text-balance font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl md:text-6xl">
            Your looks and presence, <span className="text-primary">scored and tracked.</span>
          </h1>
          <p className="max-w-md text-pretty text-lg leading-relaxed text-muted-foreground">
            MaxForm turns your appearance and presence into an objective score you can actually improve. Scan, get your
            baseline, follow a daily routine, and watch your form trend upward.
          </p>
          <div className="flex w-full flex-col items-start gap-3">
            <WaitlistForm id="waitlist-hero" />
            <p className="flex items-center gap-2 text-sm text-muted-foreground">
              <Lock className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
              Spots open in small waves. Join now to hold your place in line.
            </p>
          </div>
          <p className="text-xs text-muted-foreground">Free during beta · iPhone · Sign in with Apple</p>
        </div>

        <div className="relative flex justify-center pt-4 md:pt-0">
          <PhoneMockup src={SCREENSHOTS.home} alt="MaxForm home screen showing a form score of 8.1" priority />
        </div>
      </div>
    </section>
  )
}
