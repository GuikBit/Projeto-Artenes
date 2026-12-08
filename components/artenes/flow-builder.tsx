"use client"

import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react"
import { useEffect, useRef, useState } from "react"
import {
  Bot, Clock, GitBranch, Headphones, ListOrdered, MessageCircle, MousePointerClick, Phone, Plug, Rocket, Star, Voicemail, Workflow,
} from "lucide-react"
import { SectionHeading } from "./section-heading"

type Node = { id: string; label: string; kind: "start" | "logic" | "bot" | "queue" | "end"; Icon: typeof Phone; x: number; y: number }
type Flow = { nodes: Node[]; edges: [string, string, string?][]; route: string[] }

const flows: Record<"voz" | "chat", Flow> = {
  voz: {
    nodes: [
      { id: "in", label: "Ligação recebida", kind: "start", Icon: Phone, x: 12, y: 50 },
      { id: "hr", label: "Horário de atendimento", kind: "logic", Icon: Clock, x: 32, y: 50 },
      { id: "ura", label: "URA menu principal", kind: "bot", Icon: ListOrdered, x: 52, y: 28 },
      { id: "rec", label: "Recado fora do horário", kind: "bot", Icon: Voicemail, x: 52, y: 76 },
      { id: "v", label: "Fila Vendas", kind: "queue", Icon: Headphones, x: 71, y: 14 },
      { id: "f", label: "Fila Financeiro", kind: "queue", Icon: Headphones, x: 71, y: 42 },
      { id: "nps", label: "Pesquisa na URA", kind: "end", Icon: Star, x: 89, y: 28 },
    ],
    edges: [["in", "hr"], ["hr", "ura", "aberto"], ["hr", "rec", "fechado"], ["ura", "v", "1"], ["ura", "f", "2"], ["v", "nps"], ["f", "nps"]],
    route: ["in", "hr", "ura", "f", "nps"],
  },
  chat: {
    nodes: [
      { id: "in", label: "Mensagem recebida", kind: "start", Icon: MessageCircle, x: 12, y: 50 },
      { id: "bot", label: "Bot identifica o cliente", kind: "bot", Icon: Bot, x: 32, y: 50 },
      { id: "crm", label: "Consulta no seu sistema", kind: "logic", Icon: Plug, x: 52, y: 28 },
      { id: "q", label: "Fila Vendas", kind: "queue", Icon: Headphones, x: 52, y: 76 },
      { id: "via", label: "Bot de 2ª via", kind: "bot", Icon: GitBranch, x: 71, y: 14 },
      { id: "at", label: "Fila Atendimento", kind: "queue", Icon: Headphones, x: 71, y: 42 },
      { id: "nps", label: "Bot de pesquisa", kind: "end", Icon: Star, x: 89, y: 50 },
    ],
    edges: [["bot", "crm", "cliente"], ["bot", "q", "novo"], ["in", "bot"], ["crm", "via", "boleto"], ["crm", "at", "outro"], ["at", "nps"], ["q", "nps"], ["via", "nps"]],
    route: ["in", "bot", "crm", "via", "nps"],
  },
}

const kindStyle: Record<Node["kind"], string> = {
  start: "border-emerald-400/40 text-emerald-300",
  logic: "border-amber-300/40 text-amber-200",
  bot: "border-accent-light/40 text-accent-light",
  queue: "border-accent-secondary/50 text-accent-secondary-soft",
  end: "border-white/25 text-white/80",
}

const palette = [
  { label: "Mensagem", Icon: MessageCircle },
  { label: "Menu", Icon: ListOrdered },
  { label: "Condição", Icon: GitBranch },
  { label: "Horário", Icon: Clock },
  { label: "Fila", Icon: Headphones },
  { label: "Integração", Icon: Plug },
  { label: "Pesquisa", Icon: Star },
]

const steps = [
  { Icon: MousePointerClick, title: "Arraste os blocos", text: "Mensagem, menu, condição, horário, fila e pesquisa. Cada bloco faz uma coisa só." },
  { Icon: Workflow, title: "Conecte as saídas", text: "Ligue cada opção ao próximo passo. O desenho mostra exatamente o caminho do cliente." },
  { Icon: Rocket, title: "Publique", text: "O fluxo entra no ar na hora, para telefone e chat." },
]

const edgePath = (a: Node, b: Node) => {
  const mx = (a.x + b.x) / 2
  return `M ${a.x} ${a.y * 0.56} C ${mx} ${a.y * 0.56}, ${mx} ${b.y * 0.56}, ${b.x} ${b.y * 0.56}`
}

export function FlowBuilder() {
  const [tab, setTab] = useState<"voz" | "chat">("voz")
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: false, margin: "-25% 0px" })
  const reduce = useReducedMotion()
  const [hop, setHop] = useState(0)
  const flow = flows[tab]
  const byId = Object.fromEntries(flow.nodes.map((n) => [n.id, n]))

  useEffect(() => {
    setHop(0)
    if (!inView) return
    const id = setInterval(() => setHop((h) => (h + 1) % (flow.route.length + 2)), 900)
    return () => clearInterval(id)
  }, [inView, tab, flow.route.length])

  const lit = new Set(flow.route.slice(0, hop))
  const litEdge = (a: string, b: string) => {
    const ia = flow.route.indexOf(a)
    return ia >= 0 && flow.route[ia + 1] === b && hop > ia + 1
  }

  return (
    <section id="flow" className="relative scroll-mt-20 bg-surface-dark py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            title="Filas e bots montados como um desenho."
            highlight="Sem programar."
            description="O mesmo editor visual monta a URA do telefone e o bot do chat. Quem conhece a operação consegue configurar sozinho."
          />
          <div role="tablist" aria-label="Exemplos de fluxo" className="relative inline-flex self-start rounded-full border border-white/10 bg-white/[0.03] p-1 lg:self-auto">
            {(["voz", "chat"] as const).map((t) => (
              <button
                key={t}
                role="tab"
                aria-selected={tab === t}
                onClick={() => setTab(t)}
                className={`relative rounded-full px-5 py-2 text-sm font-medium outline-none transition-colors focus-visible:ring-2 focus-visible:ring-accent-light ${tab === t ? "text-white" : "text-white/50 hover:text-white/80"}`}
              >
                {tab === t && <motion.span layoutId="flow-tab" className="absolute inset-0 rounded-full bg-accent/40" transition={{ type: "spring", stiffness: 400, damping: 32 }} />}
                <span className="relative">{t === "voz" ? "Fila por telefone" : "Bot de chat"}</span>
              </button>
            ))}
          </div>
        </div>

        <div ref={ref} className="mt-12 overflow-x-auto rounded-3xl border border-white/[0.08] bg-surface-panel">
          <div className="flex min-w-[860px]">
            {/* paleta de blocos */}
            <div className="w-[150px] shrink-0 border-r border-white/[0.06] p-3">
              <p className="px-2 pb-2 text-xs text-white/40">Blocos</p>
              {palette.map((p, i) => (
                <motion.div
                  key={p.label}
                  className="mb-1.5 flex cursor-grab items-center gap-2 rounded-lg border border-white/[0.06] bg-white/[0.02] px-2.5 py-2 text-xs text-white/65"
                  animate={!reduce && inView && i === 2 ? { x: [0, 14, 0], boxShadow: ["0 0 0 rgba(0,0,0,0)", "0 8px 24px rgba(var(--accent-rgb),.45)", "0 0 0 rgba(0,0,0,0)"] } : undefined}
                  transition={{ duration: 2.4, repeat: Infinity, repeatDelay: 1.5 }}
                >
                  <p.Icon className="h-3.5 w-3.5 text-accent-light" /> {p.label}
                </motion.div>
              ))}
            </div>

            {/* canvas */}
            <div className="bg-dot-grid relative h-[440px] flex-1">
              <AnimatePresence mode="wait">
                <motion.div key={tab} className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
                  <svg viewBox="0 0 100 56" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden>
                    {flow.edges.map(([a, b], i) => {
                      const on = litEdge(a, b)
                      return (
                        <motion.path
                          key={a + b}
                          d={edgePath(byId[a], byId[b])}
                          fill="none"
                          vectorEffect="non-scaling-stroke"
                          stroke={on ? "var(--accent-light)" : "rgba(255,255,255,0.18)"}
                          strokeWidth={on ? 2.2 : 1.4}
                          initial={reduce ? false : { pathLength: 0 }}
                          animate={inView ? { pathLength: 1 } : undefined}
                          transition={{ duration: 0.7, delay: 0.25 + i * 0.12, ease: "easeInOut" }}
                        />
                      )
                    })}
                  </svg>

                  {flow.edges.map(([a, b, label]) => {
                    if (!label) return null
                    const A = byId[a], B = byId[b]
                    return (
                      <span
                        key={`l-${a}-${b}`}
                        className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10 bg-surface-panel px-2 py-0.5 text-[10px] text-white/55"
                        style={{ left: `${(A.x + B.x) / 2}%`, top: `${(A.y + B.y) / 2}%` }}
                      >
                        {label}
                      </span>
                    )
                  })}

                  {flow.nodes.map((n, i) => {
                    const on = lit.has(n.id)
                    return (
                      <motion.div
                        key={n.id}
                        className="absolute w-[132px] -translate-x-1/2 -translate-y-1/2"
                        style={{ left: `${n.x}%`, top: `${n.y}%` }}
                        initial={reduce ? false : { opacity: 0, scale: 0.8 }}
                        animate={inView ? { opacity: 1, scale: 1 } : undefined}
                        transition={{ duration: 0.45, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <div
                          className={`rounded-xl border bg-surface-panel px-3 py-2.5 transition-shadow duration-300 ${kindStyle[n.kind]} ${
                            on ? "shadow-[0_0_0_1px_var(--accent-light),0_0_28px_rgba(var(--accent-light-rgb),0.55)]" : ""
                          }`}
                        >
                          <n.Icon className="h-4 w-4" />
                          <div className="mt-1.5 text-[12px] font-medium leading-tight text-white/90">{n.label}</div>
                        </div>
                      </motion.div>
                    )
                  })}
                </motion.div>
              </AnimatePresence>
              <div className="absolute bottom-3 right-4 flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-[11px] text-emerald-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Publicado
              </div>
            </div>
          </div>
        </div>

        <ol className="mt-10 grid gap-8 sm:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s.title} className="relative pl-12">
              <span className="absolute left-0 top-0 flex h-9 w-9 items-center justify-center rounded-full border border-accent-light/30 bg-accent/15 text-sm font-semibold text-accent-light">
                {i + 1}
              </span>
              <h3 className="flex items-center gap-2 text-lg font-semibold text-white">{s.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-white/55">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
