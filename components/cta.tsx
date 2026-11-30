import { WaitlistForm } from "@/components/waitlist-form"

export function Cta() {
  return (
    <section id="waitlist" className="mx-auto max-w-6xl px-5 pb-24">
      <div className="relative overflow-hidden rounded-3xl bg-primary px-8 py-16 text-center text-primary-foreground md:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-primary-foreground/10 blur-2xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-primary-foreground/10 blur-2xl"
        />
        <div className="relative mx-auto max-w-xl">
          <h2 className="text-balance font-display text-3xl font-bold tracking-tight sm:text-4xl">
            Get early access to MaxForm
          </h2>
          <p className="mt-4 text-pretty text-lg leading-relaxed text-primary-foreground/80">
            MaxForm is invite-only while we build it with a small group of early members. Join the waitlist and we&apos;ll reach out when your spot opens.
          </p>
          <div className="mt-8 flex justify-center">
            <WaitlistForm id="waitlist-cta" tone="inverted" />
          </div>
          <p className="mt-4 text-sm text-primary-foreground/70">One email when your invite is ready. No spam.</p>
        </div>
      </div>
    </section>
  )
}
