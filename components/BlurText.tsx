"use client"

// Adaptado do BlurText do React Bits (reactbits.dev), reescrito sobre motion/react
// com suporte a prefers-reduced-motion e a trechos com estilo próprio.
import { motion, useInView, useReducedMotion } from "motion/react"
import { useRef } from "react"

type Segment = string | { text: string; className?: string }

interface BlurTextProps {
  /** Texto simples ou lista de trechos (cada trecho pode ter sua própria classe). */
  text: Segment | Segment[]
  as?: "h1" | "h2" | "h3" | "p" | "span"
  className?: string
  /** Atraso entre palavras, em segundos. */
  stagger?: number
  delay?: number
  /** Anima ao entrar na tela (padrão) ou imediatamente. */
  trigger?: "inView" | "mount"
}

export default function BlurText({
  text,
  as = "p",
  className = "",
  stagger = 0.06,
  delay = 0,
  trigger = "inView",
}: BlurTextProps) {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" })
  const reduce = useReducedMotion()
  const active = trigger === "mount" || inView

  const segments = (Array.isArray(text) ? text : [text]).map((s) =>
    typeof s === "string" ? { text: s, className: undefined } : s,
  )

  const words: { word: string; className?: string }[] = []
  segments.forEach((seg) => {
    seg.text.split(/(\s+)/).forEach((w) => {
      if (w.trim()) words.push({ word: w, className: seg.className })
      else if (w) words.push({ word: " " })
    })
  })

  const Tag = motion[as]
  let index = 0

  return (
    <Tag ref={ref as never} className={className}>
      {words.map((w, i) => {
        if (w.word === " ") return " "
        const d = delay + index++ * stagger
        return (
          <motion.span
            key={i}
            className={`inline-block ${w.className ?? ""}`}
            initial={reduce ? false : { opacity: 0, filter: "blur(10px)", y: 14 }}
            animate={active ? { opacity: 1, filter: "blur(0px)", y: 0 } : undefined}
            transition={{ duration: 0.7, delay: d, ease: [0.22, 1, 0.36, 1] }}
          >
            {w.word}
          </motion.span>
        )
      })}
    </Tag>
  )
}
