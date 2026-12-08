"use client"

import { MotionConfig } from "motion/react"

/** Respeita o "reduzir movimento" do sistema em todas as animações do motion. */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>
}
