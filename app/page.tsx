import { SiteNav } from "@/components/site-nav"
import { SiteFooter } from "@/components/site-footer"
import { FaceDraw } from "@/components/face-draw"
import { WaitlistForm } from "@/components/waitlist-form"

export default function Page() {
  return (
    <div className="flex min-h-svh flex-col bg-background">
      <SiteNav />
      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col items-center justify-center gap-10 px-6 pb-10 pt-4 md:flex-row md:py-10 md:justify-between md:gap-10">
        <div className="order-2 max-w-md md:order-1">
          <h1 className="text-balance text-[44px] font-black leading-[0.95] tracking-tighter sm:text-6xl">
            This is how a camera sees your face.
          </h1>
          <p className="mt-6 text-pretty text-lg leading-relaxed text-muted-foreground">
            MaxForm maps your skin, structure and voice, then tells you the one thing to work on first.
          </p>
          <WaitlistForm id="waitlist" className="mt-9" />
          <p className="mt-3 px-1 text-sm text-muted-foreground">iPhone. Invite only for now.</p>
        </div>
        <div className="order-1 w-full max-w-[210px] md:order-2 md:max-w-[360px]">
          <FaceDraw />
        </div>
      </main>
      <SiteFooter />
    </div>
  )
}
