import { Wordmark } from "@/components/wordmark"
import { TESTFLIGHT_URL } from "@/lib/constants"

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-5 py-10 sm:flex-row">
        <div className="flex flex-col items-center gap-2 sm:items-start">
          <Wordmark className="text-lg" />
          <p className="text-sm text-muted-foreground">joinmaxform.com</p>
        </div>
        <nav className="flex items-center gap-6 text-sm text-muted-foreground" aria-label="Footer">
          <a href="#features" className="transition-colors hover:text-foreground">
            Features
          </a>
          <a href="#how" className="transition-colors hover:text-foreground">
            How it works
          </a>
          <a
            href={TESTFLIGHT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-foreground"
          >
            TestFlight
          </a>
        </nav>
      </div>
      <div className="border-t border-border py-5">
        <p className="text-center text-xs text-muted-foreground">
          &copy; {new Date().getFullYear()} MaxForm. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
