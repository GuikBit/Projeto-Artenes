"use client"

import { motion, useInView, useReducedMotion } from "motion/react"
import { useEffect, useRef, useState } from "react"
import { platformModules, selectModule, type ModuleId } from "./platform-modules"

/* Ordem na órbita (sentido horário a partir do topo direito):
   metade direita = digital e gestão, metade esquerda = voz,
   espelhando as colunas do sub-hero. */
const orbitOrder: ModuleId[] = ["agente-texto", "omnichannel", "fluxos", "gestao", "agente-voz", "discador", "ura", "telefonia"]
const orbitLabel: Record<ModuleId, string> = {
  telefonia: "Telefonia",
  ura: "URA",
  discador: "Discador",
  "agente-voz": "Agente de voz",
  "agente-texto": "Agente de texto",
  omnichannel: "Omnichannel",
  fluxos: "Fluxos",
  gestao: "Gestão",
}
/* Sequência do destaque: alterna voz e digital para mostrar tudo acontecendo junto. */
const sequence: ModuleId[] = ["telefonia", "agente-texto", "agente-voz", "omnichannel", "discador", "fluxos", "ura", "gestao"]

const R = 35 // raio da órbita, em % do palco
const angleOf = (i: number) => ((-90 + 22.5 + i * 45) * Math.PI) / 180
const posOf = (i: number) => ({ x: 50 + R * Math.cos(angleOf(i)), y: 50 + R * Math.sin(angleOf(i)) })

function useTicker(ms: number, running: boolean) {
  const [t, setT] = useState(0)
  useEffect(() => {
    if (!running) return
    const id = setInterval(() => setT((x) => x + 1), ms)
    return () => clearInterval(id)
  }, [ms, running])
  return t
}

const netPoints = [
  [4, 22], [14, 8], [26, 30], [8, 58], [20, 74], [34, 92], [62, 96], [80, 82], [94, 64], [88, 40], [96, 14], [74, 6], [50, 2], [40, 18],
]
const netLinks = [[0, 1], [1, 13], [0, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [11, 12], [12, 13], [2, 13], [9, 7]]

function Network() {
  return (
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-[-8%] h-[116%] w-[116%] opacity-60" aria-hidden>
      {netLinks.map(([a, b], i) => (
        <line key={i} x1={netPoints[a][0]} y1={netPoints[a][1]} x2={netPoints[b][0]} y2={netPoints[b][1]} stroke="rgba(var(--accent-light-rgb),0.18)" strokeWidth={1} vectorEffect="non-scaling-stroke" />
      ))}
      {netPoints.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={0.5} fill="var(--accent-light)" opacity={0.7}>
          <animate attributeName="opacity" values="0.2;0.9;0.2" dur={`${3 + (i % 4)}s`} repeatCount="indefinite" begin={`${i * 0.3}s`} />
        </circle>
      ))}
    </svg>
  )
}

export function HeroStage() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref)
  const reduce = useReducedMotion()
  const t = useTicker(2000, inView)
  const activeId = sequence[t % sequence.length]
  const activeIdx = orbitOrder.indexOf(activeId)
  const p = posOf(activeIdx)

  const open = (id: ModuleId) => {
    selectModule(id)
    document.getElementById("plataforma")?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" })
  }

  return (
    <div ref={ref} className="relative mx-auto aspect-square w-full max-w-[600px]">
      <Network />

      {/* órbita */}
      <div className="absolute inset-[15%] rounded-full border border-white/[0.07]" />
      <div className="absolute inset-[15%] rounded-full" style={{ background: "radial-gradient(circle, rgba(var(--accent-rgb),0.18) 0%, transparent 62%)" }} />
      {!reduce && (
        <motion.div className="absolute inset-[15%]" animate={{ rotate: 360 }} transition={{ duration: 18, repeat: Infinity, ease: "linear" }}>
          <span className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent-light shadow-[0_0_14px_4px_rgba(var(--accent-light-rgb),0.6)]" />
        </motion.div>
      )}
      <motion.div
        className="absolute inset-[32%] rounded-full border border-dashed border-white/[0.12]"
        animate={reduce ? undefined : { rotate: -360 }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
      >
        {Array.from({ length: 12 }).map((_, i) => (
          <span key={i} className="absolute left-1/2 top-1/2 h-px w-[54%] origin-left bg-gradient-to-r from-transparent via-transparent to-white/[0.12]" style={{ transform: `rotate(${i * 30}deg)` }} />
        ))}
      </motion.div>

      {/* feixe do centro até o módulo em destaque */}
      <svg viewBox="0 0 100 100" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden>
        <defs>
          <linearGradient id="beam" gradientUnits="userSpaceOnUse" x1="50" y1="50" x2={p.x} y2={p.y}>
            <stop offset="0%" stopColor="var(--accent-light)" stopOpacity="0" />
            <stop offset="100%" stopColor="var(--accent-secondary)" stopOpacity="0.95" />
          </linearGradient>
        </defs>
        <motion.line
          key={activeId}
          x1={50}
          y1={50}
          x2={p.x}
          y2={p.y}
          stroke="url(#beam)"
          strokeWidth={0.5}
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        />
        {!reduce && (
          <circle key={`dot-${activeId}`} r="0.9" fill="var(--accent-secondary)">
            <animateMotion dur="1.2s" repeatCount="indefinite" path={`M 50 50 L ${p.x} ${p.y}`} />
          </circle>
        )}
      </svg>

      {/* módulos */}
      {orbitOrder.map((id, i) => {
        const m = platformModules.find((x) => x.id === id)!
        const pos = posOf(i)
        const isOn = id === activeId
        return (
          <button
            key={id}
            type="button"
            onClick={() => open(id)}
            aria-label={`${m.name}: ver detalhes`}
            className="group absolute z-10 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-accent-light"
            style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
          >
            <motion.span
              animate={{ scale: isOn ? 1.12 : 1 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className={`flex h-[clamp(40px,9vw,56px)] w-[clamp(40px,9vw,56px)] items-center justify-center rounded-2xl border transition-colors duration-500 ${
                isOn
                  ? "border-transparent bg-gradient-to-br from-cta-from to-cta-to text-cta-foreground shadow-[0_10px_40px_-6px_rgba(var(--accent-secondary-rgb),0.7)]"
                  : "border-white/10 bg-surface-panel/90 text-accent-light backdrop-blur group-hover:border-accent-light/40"
              }`}
            >
              <m.Icon className="h-[42%] w-[42%]" />
            </motion.span>
            <span className={`mt-1.5 whitespace-nowrap text-[clamp(9px,1.6vw,12px)] font-medium transition-colors duration-500 ${isOn ? "text-white" : "text-white/50 group-hover:text-white/80"}`}>
              {orbitLabel[id]}
            </span>
          </button>
        )
      })}

      {/* núcleo */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2">
        <div className="relative flex h-[clamp(84px,19vw,124px)] w-[clamp(84px,19vw,124px)] items-center justify-center">
          <div className="absolute -inset-[22%] rounded-[34%] bg-accent/15 blur-md" />
          {!reduce && (
            <motion.span
              key={activeId}
              className="absolute inset-0 rounded-[30%] border border-accent-light/60"
              initial={{ scale: 1, opacity: 0.8 }}
              animate={{ scale: 1.45, opacity: 0 }}
              transition={{ duration: 1.4, ease: "easeOut" }}
            />
          )}
          <div className="relative flex h-full w-full flex-col items-center justify-center rounded-[30%] border border-white/15 bg-gradient-to-br from-accent/50 via-surface-panel to-accent-secondary/45 shadow-[0_20px_60px_-10px_rgba(var(--accent-rgb),0.8),inset_0_1px_0_rgba(255,255,255,0.15)]">
            <span className="text-gradient-brand text-[clamp(30px,7vw,48px)] font-bold leading-none tracking-tighter">A</span>
            <span className="mt-1 text-[clamp(9px,1.6vw,11px)] font-medium tracking-wide text-white/70">Artenes</span>
          </div>
        </div>
      </div>
    </div>
  )
}
