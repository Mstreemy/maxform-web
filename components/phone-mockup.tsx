import Image from "next/image"
import { cn } from "@/lib/utils"

export function PhoneMockup({
  src,
  alt,
  className,
  priority = false,
  tilt = "left",
}: {
  src: string
  alt: string
  className?: string
  priority?: boolean
  tilt?: "left" | "right" | "none"
}) {
  // Flat and centered on mobile; subtle 3D turn only on md+ screens.
  const tiltClass =
    tilt === "left"
      ? "md:[transform:rotateY(16deg)_rotateX(3deg)]"
      : tilt === "right"
        ? "md:[transform:rotateY(-16deg)_rotateX(3deg)]"
        : ""

  return (
    <div className={cn("relative w-[220px] sm:w-[248px] md:w-[268px] [perspective:1600px]", className)}>
      {/* Contact shadow on the floor */}
      <div
        aria-hidden="true"
        className="absolute inset-x-8 bottom-3 -z-10 h-12 rounded-[50%] bg-black/30 blur-2xl"
      />

      {/* Phone body rotated as one rigid object */}
      <div
        className={cn(
          "relative transition-transform duration-700 ease-out will-change-transform [transform-style:preserve-3d]",
          tiltClass,
        )}
      >
        {/* Physical side buttons */}
        <div className="absolute -left-[2px] top-[110px] h-7 w-[3px] rounded-l bg-zinc-600" aria-hidden="true" />
        <div className="absolute -left-[2px] top-[150px] h-11 w-[3px] rounded-l bg-zinc-600" aria-hidden="true" />
        <div className="absolute -left-[2px] top-[206px] h-11 w-[3px] rounded-l bg-zinc-600" aria-hidden="true" />
        <div className="absolute -right-[2px] top-[172px] h-16 w-[3px] rounded-r bg-zinc-600" aria-hidden="true" />

        {/* Titanium outer frame */}
        <div className="relative rounded-[3.3rem] bg-gradient-to-br from-zinc-500 via-zinc-700 to-zinc-800 p-[4px] shadow-2xl shadow-primary/25">
          {/* Black bezel */}
          <div className="relative rounded-[3rem] bg-black p-[9px]">
            {/* Screen */}
            <div className="relative overflow-hidden rounded-[2.5rem] bg-black">
              <Image
                src={src || "/placeholder.svg"}
                alt={alt}
                width={704}
                height={1520}
                priority={priority}
                className="block h-auto w-full"
              />

              {/* Dynamic Island */}
              <div
                className="absolute left-1/2 top-[12px] z-10 flex h-[27px] w-[92px] -translate-x-1/2 items-center justify-end rounded-full bg-black pr-3"
                aria-hidden="true"
              >
                <span className="relative h-[12px] w-[12px] rounded-full bg-zinc-900 ring-1 ring-zinc-700/50">
                  <span className="absolute left-1/2 top-1/2 h-[4px] w-[4px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-900" />
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
