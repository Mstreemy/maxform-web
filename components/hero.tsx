import { WaitlistForm } from "@/components/waitlist-form"
import { ScanPreview } from "@/components/scan-preview"

export function Hero() {
  return (
    <section id="top" className="mx-auto grid max-w-5xl items-center gap-16 px-6 pb-28 pt-14 md:grid-cols-[1.1fr_1fr] md:pt-24">
      <div>
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">iPhone · private beta</p>
        <h1 className="mt-5 text-balance text-5xl font-black leading-[0.98] tracking-tighter sm:text-6xl md:text-7xl">
          Know what&apos;s actually changing.
        </h1>
        <p className="mt-6 max-w-md text-pretty text-lg leading-relaxed text-muted-foreground">
          A face scan that reads your skin and a 10-second scan of how you talk. You get a short weekly plan, and every
          tip shows where it came from.
        </p>
        <WaitlistForm id="waitlist-hero" className="mt-9" />
        <p className="mt-3 px-1 text-sm text-muted-foreground">Free during beta. Sign in with Apple.</p>
      </div>
      <div className="flex justify-center md:justify-end">
        <ScanPreview />
      </div>
    </section>
  )
}
