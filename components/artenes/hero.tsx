"use client"

import { motion, useReducedMotion } from "motion/react"
import { Check } from "lucide-react"
import BlurText from "@/components/BlurText"
import RotatingText from "@/components/RotatingText"
import { HeroStage } from "./hero-stage"
import { PrimaryCta, WhatsappCta } from "./cta-buttons"
import { channelOrder, channels } from "./channels"

const rotating = channelOrder.map((id) => ({
  text: id === "phone" ? "telefone" : channels[id].label,
  color: channels[id].color,
}))

const highlights = ["Agente de voz com IA que resolve a ligação sozinho", "Discador automático, power e preditivo", "URA, URA reversa e bots de chat"]

export function Hero() {
  const reduce = useReducedMotion()
  const fade = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] as const },
  })

  return (
    <section className="relative overflow-hidden bg-surface-dark pt-28 pb-20 sm:pt-36 lg:pb-28">
      <div className="bg-dot-grid mask-radial pointer-events-none absolute inset-0 opacity-50" />
      <div className="pointer-events-none absolute -top-40 left-1/4 h-[620px] w-[620px] rounded-full bg-accent/25 blur-[140px]" />
      <div className="pointer-events-none absolute top-1/3 -right-40 h-[520px] w-[520px] rounded-full bg-accent-secondary/15 blur-[140px]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-10">
        <div className="lg:col-span-5">
          <motion.div {...fade(0)} className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-[13px] text-white/65">
            <span className="h-1.5 w-1.5 rounded-full bg-accent-light shadow-[0_0_10px_var(--accent-light)]" />
            Telefonia e atendimento digital na mesma plataforma
          </motion.div>

          <BlurText
            as="h1"
            trigger="mount"
            delay={0.15}
            stagger={0.07}
            className="mt-6 text-balance text-[2.6rem] font-semibold leading-[1.02] tracking-[-0.04em] text-white sm:text-6xl xl:text-[4.1rem]"
            text={["Voz, chat e IA atendendo juntos em ", { text: "uma só plataforma.", className: "text-gradient-brand" }]}
          />

          <motion.p {...fade(0.7)} className="mt-6 max-w-[46ch] text-pretty text-lg leading-relaxed text-white/60">
            Atenda pelo{" "}
            <RotatingText items={rotating} className="font-semibold" /> com a mesma equipe, as mesmas filas e um
            relatório só. Discador, URA e bots montados por arrastar e soltar.
          </motion.p>

          <motion.div {...fade(0.85)} className="mt-9 flex flex-col gap-3 sm:flex-row">
            <PrimaryCta />
            <WhatsappCta />
          </motion.div>

          <motion.ul {...fade(1)} className="mt-9 space-y-2.5">
            {highlights.map((h) => (
              <li key={h} className="flex items-center gap-2.5 text-sm text-white/55">
                <Check className="h-4 w-4 text-accent-light" />
                {h}
              </li>
            ))}
          </motion.ul>
        </div>

        <motion.div
          className="lg:col-span-7"
          initial={reduce ? false : { opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          <HeroStage />
        </motion.div>
      </div>
    </section>
  )
}
