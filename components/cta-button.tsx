"use client"

import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button, type ButtonProps } from "@/components/ui/button"
import { useAnalytics } from "@/hooks/use-analytics"
import { cn } from "@/lib/utils"

interface CTAButtonProps extends Omit<ButtonProps, "asChild"> {
  href: string
  children: React.ReactNode
  trackingLabel?: string
  trackingLocation?: string
  showArrow?: boolean
  className?: string
}

/**
 * Reusable CTA Button component with built-in analytics tracking
 */
export function CTAButton({
  href,
  children,
  trackingLabel,
  trackingLocation = "page",
  showArrow = false,
  variant = "default",
  size = "default",
  className,
  ...props
}: CTAButtonProps) {
  const { trackCTAClick } = useAnalytics()

  const handleClick = () => {
    if (trackingLabel) {
      trackCTAClick(trackingLabel, trackingLocation)
    }
  }

  return (
    <Button
      variant={variant}
      size={size}
      className={cn(className)}
      asChild
      onClick={handleClick}
      {...props}
    >
      <Link href={href}>
        {children}
        {showArrow && <ArrowRight className="ml-2 h-4 w-4" />}
      </Link>
    </Button>
  )
}

/**
 * Primary CTA variant - high visibility
 */
export function PrimaryCTA({
  children,
  ...props
}: Omit<CTAButtonProps, "variant">) {
  return (
    <CTAButton variant="default" showArrow {...props}>
      {children}
    </CTAButton>
  )
}

/**
 * Secondary CTA variant - lower emphasis
 */
export function SecondaryCTA({
  children,
  ...props
}: Omit<CTAButtonProps, "variant">) {
  return (
    <CTAButton variant="outline" {...props}>
      {children}
    </CTAButton>
  )
}
