import Link from "next/link"

import { cn } from "@/shared/lib/utils"

import { regionHref } from "../lib/routes"
import {
  BODY_MAP_LABEL_EDGE,
  BODY_MAP_VIEWBOX,
  type BodyHotspot,
  findHotspot,
} from "../model/body-map-hotspots"
import type { RegionSummary } from "../model/types"

// Front-view silhouette, symmetric, generated from a control-point outline (see docs/plans/2026-12-19-body-map-design.md).
const BODY_PATH =
  "M200 57C197 57 192.8 56.2 191 58C189.2 59.8 190.7 65.2 189 68C187.3 70.8 185.3 73 181 75C176.7 77 167.5 77.7 163 80C158.5 82.3 156.3 84 154 89C151.7 94 150.3 100.7 149 110C147.7 119.3 147.2 133.3 146 145C144.8 156.7 143.5 167.8 142 180C140.5 192.2 138.5 206.3 137 218C135.5 229.7 134.3 241.8 133 250C131.7 258.2 129.5 261.5 129 267C128.5 272.5 128.8 279 130 283C131.2 287 133.8 290.8 136 291C138.2 291.2 141.5 289.7 143 284C144.5 278.3 143.8 267.5 145 257C146.2 246.5 148.2 233.3 150 221C151.8 208.7 154.2 195.5 156 183C157.8 170.5 159.5 156.8 161 146C162.5 135.2 163.5 121.3 165 118C166.5 114.7 168.7 119 170 126C171.3 133 172.3 149.3 173 160C173.7 170.7 174.8 181 174 190C173.2 199 169.7 205.7 168 214C166.3 222.3 164.3 228.2 164 240C163.7 251.8 165 271.3 166 285C167 298.7 169.2 312.8 170 322C170.8 331.2 171.3 331.7 171 340C170.7 348.3 167.3 361.2 168 372C168.7 382.8 174.8 396.8 175 405C175.2 413.2 169.3 416.5 169 421C168.7 425.5 168.3 430.2 173 432C177.7 433.8 193 434 197 432C201 430 197.5 424.7 197 420C196.5 415.3 194.3 412.3 194 404C193.7 395.7 195.2 381 195 370C194.8 359 193.2 346.7 193 338C192.8 329.3 193.5 327.3 194 318C194.5 308.7 195 292 196 282C197 272 198.7 258 200 258C201.3 258 203 272 204 282C205 292 205.5 308.7 206 318C206.5 327.3 207.2 329.3 207 338C206.8 346.7 205.2 359 205 370C204.8 381 206.3 395.7 206 404C205.7 412.3 203.5 415.3 203 420C202.5 424.7 199 430 203 432C207 434 222.3 433.8 227 432C231.7 430.2 231.3 425.5 231 421C230.7 416.5 224.8 413.2 225 405C225.2 396.8 231.3 382.8 232 372C232.7 361.2 229.3 348.3 229 340C228.7 331.7 229.2 331.2 230 322C230.8 312.8 233 298.7 234 285C235 271.3 236.3 251.8 236 240C235.7 228.2 233.7 222.3 232 214C230.3 205.7 226.8 199 226 190C225.2 181 226.3 170.7 227 160C227.7 149.3 228.7 133 230 126C231.3 119 233.5 114.7 235 118C236.5 121.3 237.5 135.2 239 146C240.5 156.8 242.2 170.5 244 183C245.8 195.5 248.2 208.7 250 221C251.8 233.3 253.8 246.5 255 257C256.2 267.5 255.5 278.3 257 284C258.5 289.7 261.8 291.2 264 291C266.2 290.8 268.8 287 270 283C271.2 279 271.5 272.5 271 267C270.5 261.5 268.3 258.2 267 250C265.7 241.8 264.5 229.7 263 218C261.5 206.3 259.5 192.2 258 180C256.5 167.8 255.2 156.7 254 145C252.8 133.3 252.3 119.3 251 110C249.7 100.7 248.3 94 246 89C243.7 84 241.5 82.3 237 80C232.5 77.7 223.3 77 219 75C214.7 73 212.7 70.8 211 68C209.3 65.2 210.8 59.8 209 58C207.2 56.2 203 57 200 57Z"

const { width: W, height: H } = BODY_MAP_VIEWBOX
const pct = (value: number, total: number) => `${(value / total) * 100}%`

/** Leader line: dot → short diagonal to the label row → along the row to the gutter edge. */
function leaderPoints(spot: BodyHotspot): string {
  const edge = BODY_MAP_LABEL_EDGE[spot.side]
  const bend = spot.side === "left" ? edge + 14 : edge - 14
  return `${spot.x},${spot.y} ${bend},${spot.labelY} ${edge},${spot.labelY}`
}

interface BodyFigureProps {
  regions: RegionSummary[]
  active: string | null
  onActiveChange: (slug: string | null) => void
}

/**
 * Silhouette with labelled hotspots. Decorative for assistive tech: the list next to it is the
 * accessible way in, so the labels here are mouse/touch shortcuts only (tabIndex -1).
 */
export function BodyFigure({ regions, active, onActiveChange }: BodyFigureProps) {
  const spots = regions.flatMap((region) => {
    const spot = findHotspot(region.slug)
    return spot ? [{ region, spot }] : []
  })

  return (
    <div
      aria-hidden="true"
      className="relative mx-auto w-full max-w-md"
      style={{ aspectRatio: `${W} / ${H}` }}
    >
      <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 size-full">
        <g className="fill-foreground/12">
          <ellipse cx="200" cy="32" rx="19" ry="24" />
          <path d={BODY_PATH} />
        </g>
        {spots.map(({ region, spot }) => {
          const isActive = active === region.slug
          return (
            <g key={region.slug}>
              <polyline
                points={leaderPoints(spot)}
                fill="none"
                strokeWidth="1.25"
                className={cn("stroke-foreground/30 transition-colors", isActive && "stroke-clay")}
              />
              <circle
                cx={spot.x}
                cy={spot.y}
                r={isActive ? 15 : 11}
                className={cn(
                  "fill-primary/15 transition-all duration-300",
                  isActive && "fill-clay/25",
                )}
              />
              <circle
                cx={spot.x}
                cy={spot.y}
                r="5.5"
                className={cn("fill-primary transition-colors", isActive && "fill-clay")}
              />
            </g>
          )
        })}
      </svg>

      {spots.map(({ region, spot }) => {
        const isActive = active === region.slug
        const isLeft = spot.side === "left"
        return (
          <Link
            key={region.slug}
            href={regionHref(region.slug)}
            tabIndex={-1}
            onMouseEnter={() => {
              onActiveChange(region.slug)
            }}
            onMouseLeave={() => {
              onActiveChange(null)
            }}
            data-active={isActive || undefined}
            className={cn(
              "absolute flex min-h-11 -translate-y-1/2 items-center px-2 text-sm leading-tight font-medium text-balance transition-colors hover:text-primary md:text-base",
              isLeft ? "left-0 justify-end text-right" : "right-0 justify-start text-left",
              isActive && "text-primary underline underline-offset-4",
            )}
            style={{
              top: pct(spot.labelY, H),
              width: pct(isLeft ? BODY_MAP_LABEL_EDGE.left : W - BODY_MAP_LABEL_EDGE.right, W),
            }}
          >
            {region.shortTitle}
          </Link>
        )
      })}
    </div>
  )
}
