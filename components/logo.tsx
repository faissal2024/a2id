import Image from "next/image"
import { cn } from "@/lib/utils"

export function Logo({ size = 40, className }: { size?: number; className?: string }) {
  return (
    <Image
      src="/logo.jpeg"
      alt="A²ID logo"
      width={size}
      height={size}
      className={cn("rounded-full object-cover ring-1 ring-gold/40", className)}
      priority
    />
  )
}
