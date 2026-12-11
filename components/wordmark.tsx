import { cn } from "@/lib/utils"

export function Arrow({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M12 20.6V3.4M5.5 9.9 12 3.4l6.5 6.5" stroke="currentColor" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2 text-[17px] font-semibold tracking-tight text-foreground", className)}>
      <Arrow className="h-5 w-5 text-primary" />
      MaxForm
    </span>
  )
}
