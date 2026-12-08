"use client"

import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react"
import { useEffect, useRef, useState } from "react"
import { BookOpen, CheckCircle2, Database, PhoneCall, Sparkles, UserRoundCheck, Waves } from "lucide-react"
import { SectionHeading } from "./section-heading"

type Line =
  | { who: "agent" | "client"; text: string }
  | { who: "tool"; text: string; detail: string }
  | { who: "done"; text: string }

type Scenario = {
  id: string
  name: string
  company: string
  caller: string
  knowledge: string[]
  lines: Line[]
}

/* Conversas ilustrativas: nomes, valores e empresas são fictícios. */
const scenarios: Scenario[] = [
  {
    id: "cobranca",
    name: "Cobrança",
    company: "Financeira Horizonte",
    caller: "(11) 9••••-2381",
    knowledge: ["Política de descontos", "Regras de parcelamento", "Roteiro de negociação"],
    lines: [
      { who: "agent", text: "Olá, Roberto! Aqui é a assistente da Financeira Horizonte. Posso falar sobre a sua parcela de março?" },
      { who: "client", text: "Pode. Eu sei que atrasou, mas não consigo pagar tudo agora." },
      { who: "tool", text: "Consultou o contrato no sistema", detail: "1 parcela em atraso: R$ 389,90, 12 dias" },
      { who: "agent", text: "Entendo. Consigo dividir em duas vezes de R$ 199,90, a primeira para sexta. Fica bom?" },
      { who: "client", text: "Fica ótimo, pode ser." },
      { who: "tool", text: "Registrou o acordo e enviou o boleto", detail: "Acordo 2x salvo no sistema, boleto por WhatsApp" },
      { who: "done", text: "Acordo fechado sem passar por fila" },
    ],
  },
  {
    id: "clinica",
    name: "Clínica",
    company: "Clínica Vida",
    caller: "(21) 9••••-7720",
    knowledge: ["Agenda dos médicos", "Convênios aceitos", "Preparo de exames"],
    lines: [
      { who: "client", text: "Oi, queria marcar uma consulta com cardiologista. Atende Unimed?" },
      { who: "tool", text: "Consultou convênios e agenda", detail: "Unimed aceito, 3 horários livres esta semana" },
      { who: "agent", text: "Atende sim! A Dra. Paula tem quinta às 9h ou às 14h30. Qual prefere?" },
      { who: "client", text: "Quinta às 14h30." },
      { who: "tool", text: "Agendou e enviou a confirmação", detail: "Consulta marcada, lembrete por URA reversa na véspera" },
      { who: "agent", text: "Pronto, Mariana, está marcado. Leve o cartão do convênio e um documento com foto." },
      { who: "done", text: "Consulta agendada em menos de 2 minutos" },
    ],
  },
  {
    id: "consorcio",
    name: "Consórcio",
    company: "Consórcio Alto",
    caller: "(31) 9••••-5604",
    knowledge: ["Tabela de planos", "Regras de lance", "Calendário de assembleias"],
    lines: [
      { who: "client", text: "Boa tarde, eu tenho uma cota e queria saber quando é a próxima assembleia." },
      { who: "tool", text: "Identificou o cliente pelo telefone", detail: "Grupo 1042, cota 87, parcelas em dia" },
      { who: "agent", text: "Boa tarde, Carlos! A próxima assembleia do grupo 1042 é dia 18. Quer saber como ofertar um lance?" },
      { who: "client", text: "Quero, e se eu quiser falar com meu consultor depois?" },
      { who: "agent", text: "Explico o lance agora e já peço para o Lucas, seu consultor, te ligar com uma simulação." },
      { who: "tool", text: "Transferiu para o consultor com resumo", detail: "Resumo da conversa anexado ao atendimento" },
      { who: "done", text: "Dúvida resolvida e lead quente para o consultor" },
    ],
  },
]

const capabilities = [
  { Icon: Waves, title: "Conversa natural", text: "Entende o cliente falando do jeito dele, sem menus de “digite 1”, e responde com voz natural." },
  { Icon: Database, title: "Consulta e registra no seu sistema", text: "Busca contrato, agenda, pedido ou saldo durante a ligação e grava o resultado no seu CRM ou ERP." },
  { Icon: BookOpen, title: "Treinado com o contexto da sua empresa", text: "Usa suas políticas, preços, roteiros e regras de negócio. Cada empresa tem o seu agente." },
  { Icon: UserRoundCheck, title: "Passa para uma pessoa quando precisa", text: "Transfere para a fila certa com o resumo da conversa, sem o cliente repetir nada." },
]

function Waveform({ speaker }: { speaker: "agent" | "client" | "idle" }) {
  const reduce = useReducedMotion()
  const color = speaker === "client" ? "bg-white/70" : "bg-gradient-to-t from-accent to-accent-secondary"
  return (
    <div className="flex h-12 items-center gap-[3px]" aria-hidden>
      {Array.from({ length: 36 }).map((_, i) => (
        <motion.span
          key={i}
          className={`w-[3px] rounded-full ${color}`}
          animate={
            reduce || speaker === "idle"
              ? { height: 4 }
              : { height: [6, 10 + ((i * 37) % 34), 8, 6 + ((i * 53) % 28), 6] }
          }
          transition={{ duration: 0.9 + (i % 5) * 0.12, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
    </div>
  )
}

export function VoiceAgent() {
  const [active, setActive] = useState(scenarios[0].id)
  const [step, setStep] = useState(1)
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { margin: "-20% 0px" })
  const sc = scenarios.find((s) => s.id === active)!

  useEffect(() => setStep(1), [active])
  useEffect(() => {
    if (!inView) return
    const id = setInterval(() => setStep((s) => (s >= sc.lines.length + 2 ? 1 : s + 1)), 1900)
    return () => clearInterval(id)
  }, [inView, sc.lines.length])

  const visible = sc.lines.slice(0, Math.min(step, sc.lines.length))
  const last = visible[visible.length - 1]
  const speaker = last && (last.who === "agent" || last.who === "client") ? last.who : "idle"
  const seconds = 8 + step * 17
  const finished = step >= sc.lines.length

  return (
    <section id="agente-voz" className="relative scroll-mt-20 overflow-hidden bg-surface-deep py-24 sm:py-32">
      <div className="pointer-events-none absolute left-1/2 top-24 h-[560px] w-[900px] -translate-x-1/2 rounded-full bg-accent-secondary/12 blur-[160px]" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="inline-flex items-center gap-2 rounded-full border border-accent-secondary/30 bg-accent-secondary/10 px-3.5 py-1.5 text-[13px] text-accent-secondary-soft">
          <Sparkles className="h-3.5 w-3.5" />
          Agente de voz com IA
        </div>
        <div className="mt-5">
          <SectionHeading
            title="Um agente de voz que atende a ligação"
            highlight="do começo ao fim."
            description="Ele conversa com o cliente, consulta o seu sistema, resolve o pedido e registra tudo, seguindo as regras do seu negócio. Quando o caso pede uma pessoa, transfere com o resumo pronto."
          />
        </div>

        <div ref={ref} className="mt-14 grid gap-8 lg:grid-cols-12">
          {/* ligação */}
          <div className="lg:col-span-7">
            <div role="tablist" aria-label="Exemplos de atendimento" className="mb-4 flex gap-2">
              {scenarios.map((s) => (
                <button
                  key={s.id}
                  role="tab"
                  aria-selected={s.id === active}
                  onClick={() => setActive(s.id)}
                  className={`relative rounded-full px-4 py-2 text-sm font-medium outline-none transition-colors focus-visible:ring-2 focus-visible:ring-accent-light ${s.id === active ? "text-white" : "text-white/50 hover:text-white/80"}`}
                >
                  {s.id === active && <motion.span layoutId="voice-tab" className="absolute inset-0 rounded-full border border-accent-secondary/40 bg-accent-secondary/20" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
                  <span className="relative">{s.name}</span>
                </button>
              ))}
            </div>

            <div className="overflow-hidden rounded-3xl border border-white/[0.08] bg-surface-panel shadow-[0_40px_120px_-50px_rgba(var(--accent-secondary-rgb),0.6)]">
              <div className="flex items-center gap-4 border-b border-white/[0.06] px-5 py-4">
                <span className="relative flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-cta-from to-cta-to">
                  <PhoneCall className="h-4 w-4 text-cta-foreground" />
                  {!finished && <span className="absolute inset-0 animate-ping rounded-full border border-accent-light/50 motion-reduce:hidden" />}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm font-medium text-white">{sc.company}</div>
                  <div className="text-xs text-white/45">
                    {sc.caller} {finished ? "ligação encerrada" : "em ligação com o agente de voz"}
                  </div>
                </div>
                <span className="tabular-nums text-sm text-white/60">
                  {String(Math.floor(seconds / 60)).padStart(2, "0")}:{String(seconds % 60).padStart(2, "0")}
                </span>
              </div>

              <div className="flex items-center justify-between gap-4 border-b border-white/[0.06] px-5 py-3">
                <Waveform speaker={finished ? "idle" : speaker} />
                <span className="shrink-0 text-xs text-white/45">
                  {finished ? "Encerrada" : speaker === "client" ? "Cliente falando" : speaker === "agent" ? "Agente falando" : "Consultando sistema…"}
                </span>
              </div>

              <div className="flex h-[400px] flex-col justify-end gap-3 overflow-hidden p-5">
                <AnimatePresence initial={false} mode="popLayout">
                  {visible.map((l, i) => (
                    <motion.div
                      key={`${sc.id}-${i}`}
                      layout
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    >
                      {l.who === "tool" ? (
                        <div className="flex items-start gap-3 rounded-xl border border-dashed border-accent-light/30 bg-accent/10 px-3.5 py-2.5">
                          <Database className="mt-0.5 h-4 w-4 shrink-0 text-accent-light" />
                          <div className="text-[13px]">
                            <span className="font-medium text-white/90">{l.text}</span>
                            <span className="block text-white/50">{l.detail}</span>
                          </div>
                        </div>
                      ) : l.who === "done" ? (
                        <div className="flex items-center justify-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-2 text-[13px] font-medium text-emerald-300">
                          <CheckCircle2 className="h-4 w-4" /> {l.text}
                        </div>
                      ) : (
                        <div className={`flex ${l.who === "client" ? "justify-end" : ""}`}>
                          <div className="max-w-[82%]">
                            <span className={`mb-1 block text-[11px] ${l.who === "client" ? "text-right text-white/40" : "text-accent-secondary-soft/80"}`}>
                              {l.who === "client" ? "Cliente" : "Agente de voz"}
                            </span>
                            <div className={`rounded-2xl px-3.5 py-2.5 text-[13.5px] leading-snug ${l.who === "client" ? "rounded-tr-sm bg-white/[0.07] text-white/85" : "rounded-tl-sm border border-accent-secondary/25 bg-gradient-to-br from-accent/25 to-accent-secondary/15 text-white"}`}>
                              {l.text}
                            </div>
                          </div>
                        </div>
                      )}
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>

              <div className="flex flex-wrap items-center gap-2 border-t border-white/[0.06] px-5 py-3.5">
                <span className="mr-1 flex items-center gap-1.5 text-xs text-white/45">
                  <BookOpen className="h-3.5 w-3.5" /> Contexto usado:
                </span>
                {sc.knowledge.map((k) => (
                  <span key={k} className="rounded-full border border-white/10 px-2.5 py-1 text-[11px] text-white/60">
                    {k}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* capacidades */}
          <ul className="flex flex-col justify-center gap-7 lg:col-span-5 lg:pl-6">
            {capabilities.map((c) => (
              <li key={c.title} className="flex gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-accent-secondary/30 bg-accent-secondary/10">
                  <c.Icon className="h-5 w-5 text-accent-secondary-soft" />
                </span>
                <div>
                  <h3 className="font-semibold text-white">{c.title}</h3>
                  <p className="mt-1 text-[15px] leading-relaxed text-white/55">{c.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
