import { Wordmark } from "@/components/wordmark"

export function SiteNav() {
  return (
    <header className="sticky top-0 z-50 bg-background/75 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
        <a href="#top" aria-label="MaxForm home">
          <Wordmark />
        </a>
        <a href="#waitlist" className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">
          Join the beta
        </a>
      </div>
    </header>
  )
}
