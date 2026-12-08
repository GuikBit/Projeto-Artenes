"use client"

import { AnimatePresence, motion, useInView } from "motion/react"
import { useEffect, useRef, useState } from "react"
import { Bot, Star, UserRound } from "lucide-react"
import { SectionHeading } from "./section-heading"
import { ChannelBadge, type ChannelId } from "./channels"

const inbox: { ch: ChannelId; name: string; preview: string; time: string; unread?: number }[] = [
  { ch: "instagram", name: "Camila Torres", preview: "Quero saber do consórcio de imóvel", time: "agora", unread: 2 },
  { ch: "whatsapp", name: "Roberto Nunes", preview: "Consegue me mandar a 2ª via?", time: "1 min", unread: 1 },
  { ch: "phone", name: "(21) 9••••-8812", preview: "Ligação recebida, URA opção 1", time: "2 min" },
  { ch: "telegram", name: "Patrícia Gomes", preview: "Obrigada pelo retorno!", time: "4 min" },
  { ch: "webchat", name: "Visitante do site", preview: "Vocês atendem em Curitiba?", time: "6 min", unread: 1 },
  { ch: "facebook", name: "Eduardo Prado", preview: "Qual o valor da parcela?", time: "9 min" },
]

type Msg =
  | { from: "client" | "bot" | "agent"; text: string; options?: string[] }
  | { from: "system"; text: string }
  | { from: "survey" }

const script: Msg[] = [
  { from: "client", text: "Oi! Quero saber sobre consórcio de imóvel 🏠" },
  { from: "bot", text: "Olá, Camila! Sou a assistente virtual. Qual valor de crédito você procura?", options: ["Até R$ 200 mil", "R$ 200 a 400 mil", "Acima de R$ 400 mil"] },
  { from: "client", text: "R$ 200 a 400 mil" },
  { from: "bot", text: "Perfeito. Vou te passar para um especialista em imóveis." },
  { from: "system", text: "Transferido para a fila Vendas Imóveis. Lucas assumiu o atendimento." },
  { from: "agent", text: "Oi, Camila, sou o Lucas! Já separei duas simulações para você 👇" },
  { from: "survey" },
]

function Bubble({ m }: { m: Msg }) {
  if (m.from === "system")
    return <div className="mx-auto w-fit rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-center text-[11px] text-white/50">{m.text}</div>
  if (m.from === "survey")
    return (
      <div className="mx-auto w-full max-w-[280px] rounded-2xl border border-accent-light/30 bg-accent/10 p-3.5 text-center">
        <div className="flex items-center justify-center gap-1.5 text-xs text-white/70">
          <Bot className="h-3.5 w-3.5 text-accent-light" /> Pesquisa pós-atendimento
        </div>
        <p className="mt-1.5 text-sm text-white/85">Como foi seu atendimento hoje?</p>
        <div className="mt-2 flex justify-center gap-1">
          {[0, 1, 2, 3, 4].map((i) => (
            <motion.span key={i} initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.3 + i * 0.08, type: "spring", stiffness: 400, damping: 18 }}>
              <Star className="h-5 w-5 fill-amber-300 text-amber-300" />
            </motion.span>
          ))}
        </div>
      </div>
    )
  const client = m.from === "client"
  return (
    <div className={`flex items-end gap-2 ${client ? "justify-end" : ""}`}>
      {!client && (
        <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${m.from === "bot" ? "bg-accent/25 text-accent-light" : "bg-emerald-400/15 text-emerald-300"}`}>
          {m.from === "bot" ? <Bot className="h-3.5 w-3.5" /> : <UserRound className="h-3.5 w-3.5" />}
        </span>
      )}
      <div className="max-w-[78%]">
        <div className={`rounded-2xl px-3.5 py-2.5 text-[13px] leading-snug ${client ? "rounded-br-sm bg-cta-from text-cta-foreground" : "rounded-bl-sm border border-white/[0.07] bg-white/[0.04] text-white/85"}`}>
          {m.text}
        </div>
        {"options" in m && m.options && (
          <div className="mt-1.5 flex flex-wrap gap-1.5">
            {m.options.map((o) => (
              <span key={o} className="rounded-full border border-accent-light/30 px-2.5 py-1 text-[11px] text-accent-light">
                {o}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export function Omnichannel() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { margin: "-20% 0px" })
  const [step, setStep] = useState(1)

  useEffect(() => {
    if (!inView) return
    const id = setInterval(() => setStep((s) => (s >= script.length + 2 ? 1 : s + 1)), 1500)
    return () => clearInterval(id)
  }, [inView])

  const visible = script.slice(0, Math.min(step, script.length))
  const typing = step < script.length && script[step]?.from !== "client" && script[step]?.from !== "system"

  return (
    <section id="omnichannel" className="relative scroll-mt-20 overflow-hidden bg-surface-deep py-24 sm:py-32">
      <div className="pointer-events-none absolute -left-40 top-1/3 h-[500px] w-[500px] rounded-full bg-accent-secondary/10 blur-[140px]" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid items-end gap-8 lg:grid-cols-2">
          <SectionHeading
            title="Seis canais, uma caixa de entrada."
            highlight="Nenhuma conversa perdida."
            description="WhatsApp, Instagram, Messenger, Telegram, webchat e telefone chegam na mesma tela, com o histórico completo do cliente."
          />
          <ul className="grid gap-3 text-sm text-white/60 sm:grid-cols-2 lg:pb-2">
            <li className="rounded-2xl border border-white/[0.07] p-4">
              <strong className="block font-medium text-white">Bot de pré-atendimento</strong>
              Identifica o cliente, entende o motivo e encaminha para a fila certa.
            </li>
            <li className="rounded-2xl border border-white/[0.07] p-4">
              <strong className="block font-medium text-white">Bot de pós-atendimento</strong>
              Envia pesquisa de satisfação e registra a nota no relatório.
            </li>
            <li className="rounded-2xl border border-white/[0.07] p-4">
              <strong className="block font-medium text-white">Transferência sem repetir</strong>
              O agente recebe tudo o que o cliente já respondeu ao bot.
            </li>
            <li className="rounded-2xl border border-white/[0.07] p-4">
              <strong className="block font-medium text-white">Respostas rápidas</strong>
              Modelos, anexos e etiquetas para padronizar a equipe.
            </li>
          </ul>
        </div>

        <div ref={ref} className="mt-14 overflow-hidden rounded-3xl border border-white/[0.08] bg-surface-panel shadow-[0_40px_120px_-50px_rgba(var(--accent-secondary-rgb),0.5)]">
          <div className="grid md:grid-cols-[300px_1fr]">
            {/* lista de conversas */}
            <div className="hidden border-r border-white/[0.06] md:block">
              <div className="border-b border-white/[0.06] px-4 py-3.5 text-sm font-medium text-white/80">Conversas abertas</div>
              <ul>
                {inbox.map((c, i) => (
                  <li key={c.name} className={`flex items-center gap-3 px-4 py-3 ${i === 0 ? "bg-accent/12 border-l-2 border-accent-light" : "border-l-2 border-transparent"}`}>
                    <ChannelBadge id={c.ch} size="md" />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="truncate text-[13px] font-medium text-white/90">{c.name}</span>
                        <span className="shrink-0 text-[10px] text-white/35">{c.time}</span>
                      </div>
                      <p className="truncate text-xs text-white/45">{c.preview}</p>
                    </div>
                    {c.unread && <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-accent-light px-1 text-[10px] font-semibold text-surface-dark">{c.unread}</span>}
                  </li>
                ))}
              </ul>
            </div>

            {/* conversa */}
            <div className="flex h-[540px] flex-col">
              <div className="flex items-center gap-3 border-b border-white/[0.06] px-5 py-3">
                <ChannelBadge id="instagram" size="sm" />
                <span className="text-sm font-medium text-white/90">Camila Torres</span>
                <span className="ml-auto rounded-full bg-white/[0.05] px-2.5 py-0.5 text-[11px] text-white/50">Vendas Imóveis</span>
              </div>
              <div className="flex flex-1 flex-col justify-end gap-3 overflow-hidden p-5">
                <AnimatePresence initial={false}>
                  {visible.map((m, i) => (
                    <motion.div key={i} layout initial={{ opacity: 0, y: 14, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}>
                      <Bubble m={m} />
                    </motion.div>
                  ))}
                  {typing && (
                    <motion.div key="typing" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex gap-1 pl-9">
                      {[0, 1, 2].map((d) => (
                        <motion.span key={d} className="h-1.5 w-1.5 rounded-full bg-white/40" animate={{ y: [0, -4, 0] }} transition={{ duration: 0.6, repeat: Infinity, delay: d * 0.12 }} />
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
