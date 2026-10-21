import {
  BoneIcon,
  type LucideProps,
  ScanSearchIcon,
  StethoscopeIcon,
  SyringeIcon,
} from "lucide-react"
import type { ComponentType } from "react"

import type { ServiceIcon as ServiceIconName } from "../model/types"

const ICONS: Record<ServiceIconName, ComponentType<LucideProps>> = {
  consultation: StethoscopeIcon,
  arthroscopy: ScanSearchIcon,
  arthroplasty: BoneIcon,
  fracture: BoneIcon,
  injection: SyringeIcon,
}

interface ServiceIconProps extends LucideProps {
  name: ServiceIconName
}

export function ServiceIcon({ name, ...props }: ServiceIconProps) {
  const Icon = ICONS[name]
  return <Icon aria-hidden="true" {...props} />
}
