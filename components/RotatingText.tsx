"use client"

// Adaptado do RotatingText do React Bits (reactbits.dev): troca palavras com
// animação por letra. Aceita cor por item para casar com a cor de cada canal.
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import { useEffect, useState } from "react"

interface RotatingTextProps {
  items: { text: string; color?: string }[]
  interval?: number
  className?: string
}

export default function RotatingText({ items, interval = 2200, className = "" }: RotatingTextProps) {
  const [index, setIndex] = useState(0)
  const reduce = useReducedMotion()

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % items.length), interval)
    return () => clearInterval(id)
  }, [items.length, interval])

  const current = items[index]

  return (
    <span className={`relative inline-flex overflow-hidden align-bottom ${className}`}>
      <span className="sr-only">{items.map((i) => i.text).join(", ")}</span>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={current.text}
          aria-hidden
          className="inline-flex"
          style={{ color: current.color }}
        >
          {current.text.split("").map((ch, i) => (
            <motion.span
              key={i}
              className="inline-block whitespace-pre"
              initial={reduce ? { opacity: 0 } : { y: "100%", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={reduce ? { opacity: 0 } : { y: "-110%", opacity: 0 }}
              transition={{ type: "spring", damping: 26, stiffness: 380, delay: reduce ? 0 : i * 0.022 }}
            >
              {ch}
            </motion.span>
          ))}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}
