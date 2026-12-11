import { WaitlistForm } from "@/components/waitlist-form"

export function Cta() {
  return (
    <section id="waitlist" className="mx-auto max-w-5xl px-6 pb-32 pt-12">
      <div className="border-t border-border pt-20">
        <h2 className="max-w-2xl text-balance text-4xl font-black leading-[1.02] tracking-tighter sm:text-5xl">
          Get in early.
        </h2>
        <p className="mt-5 max-w-md text-lg leading-relaxed text-muted-foreground">
          Invites go out in small batches. Leave your email and we&apos;ll send one when your spot opens.
        </p>
        <WaitlistForm id="waitlist-cta" className="mt-9" />
      </div>
    </section>
  )
}
