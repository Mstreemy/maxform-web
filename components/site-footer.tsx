import { Wordmark } from "@/components/wordmark"

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-5xl flex-col gap-6 px-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <Wordmark className="text-base" />
        <nav className="flex items-center gap-6 text-sm text-muted-foreground" aria-label="Footer">
          <a href="/privacy" className="transition-colors hover:text-foreground">Privacy</a>
          <a href="/terms" className="transition-colors hover:text-foreground">Terms</a>
          <span>&copy; {new Date().getFullYear()} MaxForm</span>
        </nav>
      </div>
    </footer>
  )
}
