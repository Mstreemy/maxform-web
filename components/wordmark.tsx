import { cn } from "@/lib/utils"

export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cn("font-display text-xl font-bold tracking-tight", className)}>
      <span className="text-primary">MAX</span>
      <span className="text-foreground">FORM</span>
    </span>
  )
}
