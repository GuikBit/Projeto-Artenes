"use client"

import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react"
import { useEffect, useRef, useState } from "react"
import { ArrowRight, Check, CheckCircle2 } from "lucide-react"
import Link from "next/link"
import { platformModules, selectModule, useSelectedModule, userHasInteracted, type ModuleId, type PlatformModule } from "./platform-modules"

const AUTO_MS = 9000

/* Seção da página que aprofunda cada módulo. */
const sectionOf: Record<ModuleId, string> = {
  telefonia: "#telefonia",
  ura: "#telefonia",
  discador: "#telefonia",
  "agente-voz": "#agente-voz",
  "agente-texto": "#omnichannel",
  omnichannel: "#omnichannel",
  fluxos: "#flow",
  gestao: "#gestao",
}

const toneClass = {
  accent: "bg-accent/20 text-accent-light",
  success: "bg-emerald-400/15 text-emerald-300",
  warning: "bg-amber-300/15 text-amber-200",
  default: "bg-white/[0.06] text-white/70",
}

function ModuleButton({ m, active, align, auto }: { m: PlatformModule; active: boolean; align: "left" | "right"; auto: boolean }) {
  const reverse = align === "left"
  return (
    <button
      type="button"
      onClick={() => selectModule(m.id)}
      aria-pressed={active}
      className={`group relative flex w-full items-start gap-3 rounded-2xl p-3.5 text-left outline-none transition-colors focus-visible:ring-2 focus-visible:ring-accent-light ${reverse ? "lg:flex-row-reverse lg:text-right" : ""}`}
    >
      {active && (
        <motion.span
          layoutId="platform-active"
          className="absolute inset-0 overflow-hidden rounded-2xl border border-accent-light/30 bg-accent/10"
          transition={{ type: "spring", stiffness: 380, damping: 34 }}
        >
          {auto && (
            <motion.span
              key={m.id}
              className={`absolute bottom-0 h-[2px] bg-gradient-to-r from-cta-from to-accent-secondary ${reverse ? "right-0" : "left-0"}`}
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: AUTO_MS / 1000, ease: "linear" }}
            />
          )}
        </motion.span>
      )}
      <span
        className={`relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-colors duration-300 ${
          active ? "border-transparent bg-gradient-to-br from-cta-from to-cta-to text-cta-foreground" : "border-white/10 bg-surface-panel text-accent-light group-hover:border-accent-light/40"
        }`}
      >
        <m.Icon className="h-[18px] w-[18px]" />
      </span>
      <span className="relative min-w-0">
        <span className={`block text-[15px] font-medium transition-colors ${active ? "text-white" : "text-white/80 group-hover:text-white"}`}>{m.name}</span>
        <span className="mt-0.5 block text-sm leading-snug text-white/50">{m.short}</span>
      </span>
    </button>
  )
}

function LiveLog({ m, running }: { m: PlatformModule; running: boolean }) {
  const [t, setT] = useState(0)
  useEffect(() => {
    setT(0)
  }, [m.id])
  useEffect(() => {
    if (!running) return
    const id = setInterval(() => setT((x) => x + 1), 1300)
    return () => clearInterval(id)
  }, [running, m.id])
  const count = Math.min((t % (m.log.length + 3)) + 1, m.log.length)

  return (
    <div className="relative z-10 mx-auto w-full max-w-[400px] overflow-hidden rounded-2xl border border-white/[0.09] bg-surface-panel/95 shadow-[0_30px_80px_-30px_rgba(var(--accent-rgb),0.6)] backdrop-blur-xl">
      <div className="flex items-center justify-between border-b border-white/[0.06] px-4 py-2.5">
        <span className="flex items-center gap-2 text-xs font-medium text-white/75">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70 motion-reduce:hidden" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
          </span>
          Ao vivo
        </span>
        <span className="text-[11px] text-white/40">{m.name}</span>
      </div>
      <ol className="space-y-1 p-3">
        {m.log.map((line, i) => {
          const shown = i < count
          const last = i === m.log.length - 1
          return (
            <motion.li
              key={line}
              initial={false}
              animate={{ opacity: shown ? 1 : 0.18, x: shown ? 0 : -4 }}
              transition={{ duration: 0.35 }}
              className="flex items-start gap-2.5 rounded-lg px-2 py-1.5 text-[13px] leading-snug"
            >
              {last && shown ? (
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
              ) : (
                <span className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${shown ? "bg-accent-light" : "bg-white/20"}`} />
              )}
              <span className="flex-1 text-white/80">{line}</span>
              <span className="shrink-0 tabular-nums text-[10.5px] text-white/30">09:41:{String(6 + i * 9).padStart(2, "0")}</span>
            </motion.li>
          )
        })}
      </ol>
    </div>
  )
}

function ExampleCard({ ex, className = "", delay = 0 }: { ex: PlatformModule["examples"][number]; className?: string; delay?: number }) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 14, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.5, delay: 0.25 + delay, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.div
        animate={reduce ? undefined : { y: [0, -5, 0] }}
        transition={{ duration: 4.5 + delay * 3, repeat: Infinity, ease: "easeInOut" }}
        className="flex items-center gap-3 rounded-2xl border border-white/[0.1] bg-surface-panel/85 p-3 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.9)] backdrop-blur-xl"
      >
        <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${toneClass[ex.tone ?? "default"]}`}>
          <ex.Icon className="h-4 w-4" />
        </span>
        <span className="min-w-0">
          <span className="block text-[13px] font-medium text-white/90">{ex.title}</span>
          <span className="block text-xs leading-snug text-white/50">{ex.detail}</span>
        </span>
      </motion.div>
    </motion.div>
  )
}

function Detail({ m, running }: { m: PlatformModule; running: boolean }) {
  return (
    <motion.div
      key={m.id}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="flex h-full flex-col"
    >
      <div className="flex items-center gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-cta-from to-cta-to text-cta-foreground shadow-[0_10px_30px_-8px_rgba(var(--accent-rgb),0.7)]">
          <m.Icon className="h-5 w-5" />
        </span>
        <div>
          <h3 className="text-xl font-semibold tracking-tight text-white">{m.name}</h3>
          <p className="text-xs text-white/45">{m.side === "voz" ? "Voz" : "Digital e gestão"}</p>
        </div>
      </div>
      <p className="mt-4 text-[15px] leading-relaxed text-white/65">{m.description}</p>

      {/* janela ao vivo com exemplos nas laterais */}
      <div className="relative mt-7 sm:px-4 sm:pb-10 sm:pt-12">
        <ExampleCard ex={m.examples[0]} className="relative z-20 mb-3 sm:absolute sm:-right-2 sm:top-0 sm:mb-0 sm:w-[210px]" />
        <LiveLog m={m} running={running} />
        <ExampleCard ex={m.examples[1]} delay={0.15} className="relative z-20 mt-3 sm:absolute sm:-left-2 sm:bottom-0 sm:mt-0 sm:w-[210px]" />
      </div>

      <ul className="mt-7 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
        {m.bullets.map((b) => (
          <li key={b} className="flex items-start gap-2 text-sm text-white/70">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent-light" />
            {b}
          </li>
        ))}
      </ul>

      <Link href={sectionOf[m.id]} className="group mt-6 inline-flex items-center gap-1.5 self-start text-sm font-medium text-accent-light outline-none hover:text-white focus-visible:underline">
        Ver em detalhes
        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
      </Link>
    </motion.div>
  )
}

export function PlatformExplorer() {
  const selected = useSelectedModule()
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { margin: "-15% 0px" })
  const m = platformModules.find((x) => x.id === selected)!
  const voz = platformModules.filter((x) => x.side === "voz")
  const digital = platformModules.filter((x) => x.side === "digital")
  const auto = !userHasInteracted()

  /* Avança sozinho até a pessoa escolher um módulo. */
  useEffect(() => {
    if (!inView || !auto) return
    const id = setTimeout(() => {
      if (userHasInteracted()) return
      const i = platformModules.findIndex((x) => x.id === selected)
      selectModule(platformModules[(i + 1) % platformModules.length].id, false)
    }, AUTO_MS)
    return () => clearTimeout(id)
  }, [inView, auto, selected])

  return (
    <section id="plataforma" ref={ref} className="relative scroll-mt-20 overflow-hidden border-t border-white/[0.06] bg-surface-deep py-20 sm:py-24">
      <div className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[900px] -translate-x-1/2 rounded-full bg-accent/10 blur-[140px]" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-balance text-2xl font-semibold tracking-tight text-white sm:text-3xl">Uma plataforma, oito frentes de atendimento</h2>
          <p className="mt-3 text-base leading-relaxed text-white/60">Escolha um módulo para ver como ele funciona na prática. Todos compartilham os mesmos clientes, filas e relatórios.</p>
        </div>

        {/* celular e tablet: módulos em linha rolável */}
        <div className="-mx-5 mt-10 flex gap-2 overflow-x-auto px-5 pb-2 lg:hidden">
          {platformModules.map((x) => (
            <button
              key={x.id}
              type="button"
              onClick={() => selectModule(x.id)}
              aria-pressed={x.id === selected}
              className={`flex shrink-0 items-center gap-2 rounded-full border px-3.5 py-2 text-sm outline-none transition-colors focus-visible:ring-2 focus-visible:ring-accent-light ${
                x.id === selected ? "border-accent-light/50 bg-accent/20 text-white" : "border-white/10 text-white/60"
              }`}
            >
              <x.Icon className="h-4 w-4 text-accent-light" />
              {x.name}
            </button>
          ))}
        </div>

        <div className="mt-6 grid gap-8 lg:mt-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.85fr)_minmax(0,1fr)] lg:gap-6">
          <div className="hidden lg:block">
            <p className="mb-2 px-3.5 text-right text-xs font-medium text-white/40">Voz</p>
            <div className="space-y-1.5">
              {voz.map((x) => (
                <ModuleButton key={x.id} m={x} active={x.id === selected} align="left" auto={auto} />
              ))}
            </div>
          </div>

          <div className="relative rounded-3xl border border-white/[0.08] bg-surface-dark/70 p-5 sm:p-7">
            <AnimatePresence mode="wait" initial={false}>
              <Detail key={m.id} m={m} running={inView} />
            </AnimatePresence>
          </div>

          <div className="hidden lg:block">
            <p className="mb-2 px-3.5 text-xs font-medium text-white/40">Digital e gestão</p>
            <div className="space-y-1.5">
              {digital.map((x) => (
                <ModuleButton key={x.id} m={x} active={x.id === selected} align="right" auto={auto} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
