import type React from "react"
import {
  Utensils,
  Car,
  Receipt,
  ShoppingBag,
  Gamepad2,
  HeartPulse,
  GraduationCap,
  Repeat,
  CircleEllipsis,
} from "lucide-react"

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  utensils: Utensils,
  car: Car,
  receipt: Receipt,
  "shopping-bag": ShoppingBag,
  "gamepad-2": Gamepad2,
  "heart-pulse": HeartPulse,
  "graduation-cap": GraduationCap,
  repeat: Repeat,
  "circle-ellipsis": CircleEllipsis,
}

interface CategoryIconProps {
  icon: string
  className?: string
}

export function CategoryIcon({ icon, className = "w-4 h-4" }: CategoryIconProps) {
  const Icon = iconMap[icon]
  if (!Icon) return null
  return <Icon className={className} />
}
