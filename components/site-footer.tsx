export function SiteFooter() {
  return (
    <footer className="mx-auto flex w-full max-w-5xl items-center justify-between px-6 py-8 text-xs text-muted-foreground">
      <span>&copy; {new Date().getFullYear()} MaxForm</span>
      <nav className="flex gap-5" aria-label="Legal">
        <a href="/privacy" className="transition-colors hover:text-foreground">Privacy</a>
        <a href="/terms" className="transition-colors hover:text-foreground">Terms</a>
      </nav>
    </footer>
  )
}
