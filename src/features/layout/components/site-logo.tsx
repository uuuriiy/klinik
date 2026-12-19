import Image from "next/image"
import Link from "next/link"

import { siteConfig } from "@/shared/config/site"

import logo from "../assets/logo.png"

export function SiteLogo() {
  return (
    <Link href="/" className="flex items-center gap-3">
      <Image src={logo} alt="" width={48} height={48} preload className="size-12 shrink-0" />
      <span className="grid leading-tight">
        <span className="font-heading text-lg font-bold tracking-tight">{siteConfig.name}</span>
        <span className="hidden text-xs text-muted-foreground sm:block lg:hidden xl:block">
          {siteConfig.tagline}
        </span>
      </span>
    </Link>
  )
}
