"use client"

import { AnimatePresence, motion } from "motion/react"

interface AnimatedPriceProps {
  value: number
  prefix?: string
  gradient?: boolean
  className?: string
}

export function AnimatedPrice({ value, prefix = "R$", gradient = false, className = "" }: AnimatedPriceProps) {
  const styleClasses = gradient
    ? "bg-gradient-to-r from-accent to-accent-secondary bg-clip-text text-transparent"
    : "line-through text-muted-foreground"

  return (
    <span className={`relative inline-flex overflow-hidden ${styleClasses} ${className}`}>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={value}
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 28 }}
          className={`inline-block ${styleClasses}`}
        >
          {prefix}{value}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}
