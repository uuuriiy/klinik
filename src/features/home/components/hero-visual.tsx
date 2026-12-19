import Image from "next/image"

import { cn } from "@/shared/lib/utils"

import heroArt from "../assets/hero-art.png"

interface HeroVisualProps {
  className?: string
}

/**
 * Brand artwork (the logo's hip · spine · knee) on a sand panel with gold arcs echoing the logo
 * ring. Stands in until the clinic photoshoot — swap the contents for a photo then.
 */
export function HeroVisual({ className }: HeroVisualProps) {
  return (
    <div
      className={cn(
        "relative isolate grid place-items-center overflow-hidden rounded-3xl",
        "bg-[radial-gradient(110%_80%_at_50%_40%,var(--color-card),var(--color-background))] ring-1 ring-border",
        className,
      )}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 400 480"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 -z-10 size-full text-gold"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
      >
        <path d="M40 360A190 190 0 0 1 250 70" strokeWidth="1.5" opacity="0.7" />
        <path d="M360 140A190 190 0 0 1 150 430" strokeWidth="1.5" opacity="0.7" />
        <circle cx="200" cy="240" r="185" strokeWidth="1" opacity="0.35" />
      </svg>
      <Image
        src={heroArt}
        alt=""
        preload
        sizes="(min-width: 1024px) 360px, 60vw"
        className="w-1/2 max-w-90 drop-shadow-xl sm:h-3/4 sm:w-auto lg:h-auto lg:w-3/5"
      />
    </div>
  )
}
