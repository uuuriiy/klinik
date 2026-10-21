"use client"

import Link from "next/link"
import { useState } from "react"

import { cn } from "@/shared/lib/utils"

import { regionHref } from "../lib/routes"
import type { RegionSummary } from "../model/types"

// Hotspot coordinates on the 200×420 figure, keyed by region slug.
// Regions without a hotspot still appear in the list.
const HOTSPOTS: Record<string, { x: number; y: number }> = {
  shoulder: { x: 143, y: 94 },
  "elbow-hand": { x: 160, y: 222 },
  pelvis: { x: 92, y: 196 },
  hip: { x: 118, y: 220 },
  knee: { x: 81, y: 318 },
  "foot-ankle": { x: 121, y: 392 },
}

interface BodyMapProps {
  regions: RegionSummary[]
}

/** Figure with region hotspots + the region list; hovering either highlights both. */
export function BodyMap({ regions }: BodyMapProps) {
  const [active, setActive] = useState<string | null>(null)

  return (
    <div className="grid items-center gap-10 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-16">
      <svg
        viewBox="0 0 200 420"
        aria-hidden="true"
        className="mx-auto hidden h-auto w-full max-w-80 text-foreground/15 md:block"
      >
        <g
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="16"
        >
          <path d="M100 64v16" />
          <path d="M58 96 46 168l-10 70M142 96l12 72 10 70" />
          <path d="M88 214 82 318l-3 76-16 6M112 214l6 104 3 76 16 6" />
        </g>
        <circle cx="100" cy="40" r="24" fill="currentColor" />
        <path d="M60 88Q100 72 140 88l-6 112q-34 22-68 0Z" fill="currentColor" />
        {regions.map((region) => {
          const spot = HOTSPOTS[region.slug]
          if (!spot) return null
          const isActive = active === region.slug
          return (
            <Link
              key={region.slug}
              href={regionHref(region.slug)}
              tabIndex={-1}
              onMouseEnter={() => {
                setActive(region.slug)
              }}
              onMouseLeave={() => {
                setActive(null)
              }}
            >
              <circle
                cx={spot.x}
                cy={spot.y}
                r={isActive ? 20 : 14}
                className={cn(
                  "fill-primary/15 transition-all duration-300",
                  isActive && "fill-clay/25",
                )}
              />
              <circle
                cx={spot.x}
                cy={spot.y}
                r="7"
                className={cn("fill-primary transition-colors", isActive && "fill-clay")}
              />
            </Link>
          )
        })}
      </svg>

      <ul className="grid">
        {regions.map((region) => (
          <li key={region.slug}>
            <Link
              href={regionHref(region.slug)}
              onMouseEnter={() => {
                setActive(region.slug)
              }}
              onMouseLeave={() => {
                setActive(null)
              }}
              onFocus={() => {
                setActive(region.slug)
              }}
              onBlur={() => {
                setActive(null)
              }}
              className={cn(
                "grid gap-1 border-t border-border py-5 transition-colors",
                active === region.slug && "border-clay",
              )}
            >
              <span
                className={cn(
                  "font-heading text-2xl transition-colors",
                  active === region.slug && "text-primary",
                )}
              >
                {region.title}
              </span>
              <span className="text-muted-foreground">{region.summary}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
