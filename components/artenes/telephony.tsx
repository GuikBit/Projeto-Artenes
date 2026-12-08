"use client"

import { AnimatePresence, motion, useInView } from "motion/react"
import { useEffect, useRef, useState } from "react"
import { Gauge, Headphones, ListOrdered, PhoneCall, PhoneForwarded, PhoneOutgoing, Voicemail } from "lucide-react"
import { SectionHeading } from "./section-heading"

type ModeId = "auto" | "power" | "preditivo" | "ura" | "ura-reversa"

const modes: { id: ModeId; name: string; Icon: typeof PhoneCall; summary: string; points: string[] }[] = [
  {
    id: "auto",
    name: "Discador automático",
    Icon: PhoneOutgoing,
    summary: "Disca a lista sozinho e só passa para o agente quando uma pessoa atende.",
    points: ["Descarta caixa postal, ocupado e número inválido", "Rediscagem programada por horário", "Ideal para avisos, cobrança e campanhas"],
  },
  {
    id: "power",
    name: "Power",
    Icon: PhoneCall,
    summary: "Cada agente trabalha com várias linhas ao mesmo tempo. A primeira que atender é dele.",
    points: ["Você define quantas linhas por agente", "Ficha do cliente aparece antes do “alô”", "Mais contatos por hora sem perder o controle"],
  },
  {
    id: "preditivo",
    name: "Preditivo",
    Icon: Gauge,
    summary: "Calcula quantas chamadas disparar com base no tempo médio de conversa e na taxa de atendimento.",
    points: ["Ritmo ajustado em tempo real", "Controle de abandono configurável", "Para operações de alto volume"],
  },
  {
    id: "ura",
    name: "URA",
    Icon: ListOrdered,
    summary: "Menu de voz que identifica o motivo da ligação e leva o cliente direto para a fila certa.",
    points: ["Menus em árvore com áudio ou texto falado", "Horário de atendimento e feriados", "Consulta a sistemas antes de transferir"],
  },
  {
    id: "ura-reversa",
    name: "URA reversa",
    Icon: PhoneForwarded,
    summary: "A URA liga para o cliente: confirma consultas, avisa vencimentos e coleta respostas pelo teclado.",
    points: ["Confirmação e reagendamento automáticos", "Resultado de cada ligação no relatório", "Transfere para um agente quando o cliente pede"],
  },
]

function useTicker(ms: number, running: boolean) {
  const [t, setT] = useState(0)
  useEffect(() => {
    if (!running) return
    const id = setInterval(() => setT((x) => x + 1), ms)
    return () => clearInterval(id)
  }, [ms, running])
  return t
}

/* ── visualizações ── */

const contacts = ["Ana Ribeiro", "Carlos Lima", "Fernanda Dias", "João Pedro", "Beatriz Melo", "Ricardo Alves"]
type CallStatus = { label: string; tone: "dial" | "fail" | "ok" | "idle" }
const statusCycle: CallStatus[] = [
  { label: "Na fila do discador", tone: "idle" },
  { label: "Discando…", tone: "dial" },
  { label: "Discando…", tone: "dial" },
]
const outcomes: CallStatus[] = [
  { label: "Caixa postal, descartada", tone: "fail" },
  { label: "Atendeu, com o agente", tone: "ok" },
  { label: "Ocupado, rediscar 15 min", tone: "fail" },
  { label: "Número inválido", tone: "fail" },
  { label: "Atendeu, com o agente", tone: "ok" },
  { label: "Não atendeu, rediscar", tone: "fail" },
]
const toneClass = {
  idle: "text-white/40",
  dial: "text-amber-300",
  fail: "text-white/40 line-through decoration-white/20",
  ok: "text-emerald-300",
}

function DialerList({ tick, lines }: { tick: number; lines: number }) {
  return (
    <div className="space-y-2">
      {contacts.map((name, i) => {
        const phase = (tick - Math.floor(i / lines) * 2 + 60) % 8
        const status = phase < 3 ? statusCycle[phase] : outcomes[(i + Math.floor(tick / 8)) % outcomes.length]
        return (
          <div key={name} className="flex items-center gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] px-3.5 py-2.5">
            <span className={`h-2 w-2 shrink-0 rounded-full ${status.tone === "ok" ? "bg-emerald-400" : status.tone === "dial" ? "bg-amber-300 animate-pulse" : "bg-white/20"}`} />
            <span className="flex-1 truncate text-sm text-white/80">{name}</span>
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={status.label + phase}
                initial={{ opacity: 0, x: 8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -8 }}
                transition={{ duration: 0.25 }}
                className={`text-xs ${toneClass[status.tone]}`}
              >
                {status.label}
              </motion.span>
            </AnimatePresence>
          </div>
        )
      })}
    </div>
  )
}

function PowerVisual({ tick }: { tick: number }) {
  const agents = ["Paula", "Diego", "Marina"]
  return (
    <div className="grid gap-3 sm:grid-cols-3">
      {agents.map((a, ai) => {
        const winner = (tick + ai * 2) % 3
        const connected = (tick + ai) % 4 === 3
        return (
          <div key={a} className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-4">
            <div className="flex items-center gap-2 text-sm font-medium text-white/85">
              <Headphones className="h-4 w-4 text-accent-light" /> {a}
            </div>
            <div className="mt-4 space-y-2">
              {[0, 1, 2].map((l) => {
                const isWin = connected && l === winner
                return (
                  <motion.div
                    key={l}
                    animate={{ opacity: connected && !isWin ? 0.25 : 1 }}
                    className={`flex items-center justify-between rounded-lg px-3 py-2 text-xs ${isWin ? "bg-emerald-400/15 text-emerald-300" : "bg-white/[0.03] text-white/55"}`}
                  >
                    Linha {l + 1}
                    <span>{isWin ? "Conectado" : connected ? "Encerrada" : "Discando…"}</span>
                  </motion.div>
                )
              })}
            </div>
          </div>
        )
      })}
      <p className="text-xs text-white/40 sm:col-span-3">3 linhas por agente. A primeira pessoa que atende vai para quem está livre.</p>
    </div>
  )
}

function PredictiveVisual({ tick }: { tick: number }) {
  const states = ["Falando", "Falando", "Livre", "Pós-atendimento", "Falando", "Falando", "Livre", "Falando"]
  const rate = [2.1, 2.4, 2.2, 2.6, 2.3, 1.9][tick % 6]
  return (
    <div>
      <div className="grid grid-cols-4 gap-2">
        {states.map((_, i) => {
          const s = states[(i + tick) % states.length]
          return (
            <div key={i} className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-3 text-center">
              <Headphones className={`mx-auto h-4 w-4 ${s === "Falando" ? "text-emerald-300" : s === "Livre" ? "text-accent-light" : "text-amber-300"}`} />
              <div className="mt-1.5 text-[11px] text-white/55">{s}</div>
            </div>
          )
        })}
      </div>
      <div className="mt-5 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-4">
        <div className="flex items-baseline justify-between text-sm">
          <span className="text-white/60">Chamadas por agente livre</span>
          <motion.span key={rate} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="text-2xl font-semibold tabular-nums text-white">
            {rate.toFixed(1).replace(".", ",")}
          </motion.span>
        </div>
        <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/[0.06]">
          <motion.div className="h-full rounded-full bg-gradient-to-r from-accent to-accent-secondary" animate={{ width: `${(rate / 3) * 100}%` }} transition={{ type: "spring", stiffness: 120, damping: 20 }} />
        </div>
        <p className="mt-3 text-xs text-white/40">O ritmo sobe e desce conforme os agentes ficam livres, respeitando o limite de abandono.</p>
      </div>
    </div>
  )
}

function IvrVisual({ tick, reverse }: { tick: number; reverse: boolean }) {
  const script = reverse
    ? {
        lines: ["Olá, Ana. Aqui é a Clínica Vida.", "Sua consulta é amanhã, às 14h, com a Dra. Paula.", "Digite 1 para confirmar ou 2 para reagendar."],
        key: "1",
        result: "Consulta confirmada e registrada no sistema",
      }
    : {
        lines: ["Obrigado por ligar para a Artenes Consórcios.", "Para vendas, digite 1. Segunda via de boleto, digite 2.", "Para falar com um atendente, digite 9."],
        key: "2",
        result: "Encaminhado para a fila Financeiro",
      }
  const step = tick % 6
  return (
    <div className="grid gap-5 sm:grid-cols-[1fr_auto]">
      <div className="space-y-2.5">
        {script.lines.map((l, i) => (
          <motion.div
            key={l}
            initial={false}
            animate={{ opacity: step >= i ? 1 : 0.15, x: step >= i ? 0 : -6 }}
            transition={{ duration: 0.4 }}
            className="flex items-start gap-2.5 rounded-2xl rounded-tl-sm border border-white/[0.07] bg-white/[0.03] px-4 py-3 text-sm text-white/80"
          >
            <Voicemail className="mt-0.5 h-4 w-4 shrink-0 text-accent-light" />
            {l}
          </motion.div>
        ))}
        <motion.div
          animate={{ opacity: step >= 4 ? 1 : 0, y: step >= 4 ? 0 : 8 }}
          transition={{ duration: 0.4 }}
          className="rounded-2xl border border-emerald-400/30 bg-emerald-400/10 px-4 py-3 text-sm text-emerald-200"
        >
          Cliente digitou {script.key}. {script.result}.
        </motion.div>
      </div>
      <div className="mx-auto grid w-[168px] grid-cols-3 gap-2 self-center">
        {["1", "2", "3", "4", "5", "6", "7", "8", "9", "*", "0", "#"].map((k) => (
          <motion.div
            key={k}
            animate={{ scale: step === 3 && k === script.key ? 0.88 : 1 }}
            transition={{ duration: 0.2 }}
            className={`flex aspect-square items-center justify-center rounded-full border text-sm font-medium transition-colors duration-200 ${step === 3 && k === script.key ? "border-accent-light/60 bg-accent-light/45 text-white" : "border-white/[0.08] bg-white/[0.04] text-white/75"}`}
          >
            {k}
          </motion.div>
        ))}
      </div>
    </div>
  )
}

export function Telephony() {
  const [active, setActive] = useState<ModeId>("preditivo")
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { margin: "-20% 0px" })
  const tick = useTicker(1300, inView)
  const mode = modes.find((m) => m.id === active)!

  return (
    <section id="telefonia" className="relative scroll-mt-20 bg-surface-dark py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeading
          title="Telefonia completa, do discador à URA."
          highlight="Tudo no navegador."
          description="Escolha como sua equipe liga e como seus clientes são atendidos. Troque de modo por campanha, sem mudar de sistema."
        />

        <div ref={ref} className="mt-14 grid gap-6 lg:grid-cols-12">
          <div role="tablist" aria-label="Modos de telefonia" className="flex gap-2 overflow-x-auto pb-2 lg:col-span-4 lg:flex-col lg:overflow-visible lg:pb-0">
            {modes.map((m) => {
              const selected = m.id === active
              return (
                <button
                  key={m.id}
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActive(m.id)}
                  className={`relative flex shrink-0 items-center gap-3 rounded-2xl px-4 py-3.5 text-left outline-none transition-colors focus-visible:ring-2 focus-visible:ring-accent-light lg:shrink ${
                    selected ? "text-white" : "text-white/50 hover:text-white/80"
                  }`}
                >
                  {selected && (
                    <motion.span layoutId="tel-tab" className="absolute inset-0 rounded-2xl border border-accent-light/30 bg-accent/15" transition={{ type: "spring", stiffness: 380, damping: 32 }} />
                  )}
                  <m.Icon className={`relative h-5 w-5 ${selected ? "text-accent-light" : ""}`} />
                  <span className="relative whitespace-nowrap text-[15px] font-medium">{m.name}</span>
                </button>
              )
            })}
          </div>

          <div className="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-surface-panel p-6 sm:p-8 lg:col-span-8">
            <div className="pointer-events-none absolute -top-24 right-0 h-64 w-64 rounded-full bg-accent/20 blur-[90px]" />
            <AnimatePresence mode="wait">
              <motion.div
                key={mode.id}
                role="tabpanel"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="relative"
              >
                <h3 className="text-2xl font-semibold tracking-tight text-white">{mode.name}</h3>
                <p className="mt-2 max-w-[56ch] text-white/60">{mode.summary}</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {mode.points.map((p) => (
                    <li key={p} className="rounded-full border border-white/10 px-3 py-1 text-xs text-white/60">
                      {p}
                    </li>
                  ))}
                </ul>
                <div className="mt-7">
                  {mode.id === "auto" && <DialerList tick={tick} lines={1} />}
                  {mode.id === "power" && <PowerVisual tick={tick} />}
                  {mode.id === "preditivo" && <PredictiveVisual tick={tick} />}
                  {mode.id === "ura" && <IvrVisual tick={tick} reverse={false} />}
                  {mode.id === "ura-reversa" && <IvrVisual tick={tick} reverse />}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
