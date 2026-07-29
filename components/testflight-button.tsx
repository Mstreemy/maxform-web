import { Apple } from "lucide-react"
import { cn } from "@/lib/utils"
import { TESTFLIGHT_URL } from "@/lib/constants"

export function TestFlightButton({
  className,
  label = "Join the beta",
  sublabel = "on TestFlight",
}: {
  className?: string
  label?: string
  sublabel?: string
}) {
  return (
    <a
      href={TESTFLIGHT_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "group inline-flex items-center gap-3 rounded-2xl bg-primary px-6 py-3.5 text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-primary/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
        className,
      )}
    >
      <Apple className="h-6 w-6" strokeWidth={2} aria-hidden="true" />
      <span className="flex flex-col text-left leading-none">
        <span className="text-[0.7rem] font-medium uppercase tracking-wide opacity-80">{sublabel}</span>
        <span className="text-base font-semibold">{label}</span>
      </span>
    </a>
  )
}
