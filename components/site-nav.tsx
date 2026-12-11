import { Wordmark } from "@/components/wordmark"

export function SiteNav() {
  return (
    <header className="mx-auto flex w-full h-16 max-w-5xl items-center px-6">
      <a href="/" aria-label="MaxForm home">
        <Wordmark />
      </a>
    </header>
  )
}
