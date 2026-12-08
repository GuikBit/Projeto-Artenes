"use client"

import { AnimatePresence, motion } from "motion/react"
import { useState } from "react"
import { ChevronRight, GraduationCap, HandCoins, Landmark, LineChart, Receipt, ShoppingBag, Stethoscope } from "lucide-react"
import { SectionHeading } from "./section-heading"

const segments = [
  {
    id: "consorcio",
    name: "Consórcio",
    Icon: HandCoins,
    pain: "“Meus vendedores passam o dia discando para leads que não atendem, e os que atendem esperam demais pelo retorno.”",
    uses: [
      "Discador preditivo na base de leads, conectando só quem atende",
      "Bot no Instagram e WhatsApp que qualifica crédito e prazo",
      "URA reversa para lembrar assembleias e vencimento de parcelas",
    ],
    flow: ["Lead do anúncio", "Bot qualifica", "Fila do especialista", "Simulação no WhatsApp"],
  },
  {
    id: "clinicas",
    name: "Clínicas médicas",
    Icon: Stethoscope,
    pain: "“A recepção não dá conta do telefone e do WhatsApp ao mesmo tempo. Paciente desiste e falta na consulta.”",
    uses: [
      "URA reversa que confirma ou reagenda consultas sozinha",
      "Agente de voz que marca consultas por telefone, consultando a agenda",
      "Filas por especialidade e por unidade",
    ],
    flow: ["Paciente chama", "Bot oferece horários", "Confirmação na véspera", "Pesquisa pós-consulta"],
  },
  {
    id: "bancos",
    name: "Bancos e financeiras",
    Icon: Landmark,
    pain: "“Precisamos de escala na cobrança e no relacionamento, com gravação, rastreabilidade e controle por equipe.”",
    uses: [
      "Power e preditivo para carteiras de cobrança",
      "Agente de voz que identifica o cliente e consulta o sistema",
      "Gravação de chamadas e histórico de cada contato",
    ],
    flow: ["Carteira do dia", "Discador preditivo", "Negociação com agente", "Acordo no WhatsApp"],
  },
  {
    id: "investimentos",
    name: "Investimentos",
    Icon: LineChart,
    pain: "“Cada assessor atende do próprio celular. Quando ele sai, o histórico com o cliente vai junto.”",
    uses: [
      "WhatsApp da empresa distribuído entre os assessores",
      "Carteira de clientes vinculada a cada assessor",
      "Campanhas de ligação para oportunidades e eventos",
    ],
    flow: ["Cliente chama", "Bot identifica o assessor", "Atendimento na carteira", "Histórico salvo"],
  },
  {
    id: "cobranca",
    name: "Cobrança",
    Icon: Receipt,
    pain: "“O custo por acordo está alto. Metade das ligações cai em caixa postal.”",
    uses: [
      "Detecção de caixa postal e rediscagem programada",
      "Régua de cobrança com voz, WhatsApp e URA reversa",
      "Agente de voz que negocia, gera o acordo e envia o boleto",
    ],
    flow: ["Régua do dia", "URA reversa avisa", "Bot envia 2ª via", "Agente negocia o restante"],
  },
  {
    id: "varejo",
    name: "Varejo e e-commerce",
    Icon: ShoppingBag,
    pain: "“Na Black Friday as mensagens explodem e ninguém sabe quem respondeu o quê.”",
    uses: [
      "Bot de rastreio de pedido e troca",
      "Filas separadas para vendas e pós-venda",
      "Respostas rápidas e etiquetas por motivo",
    ],
    flow: ["Mensagem do cliente", "Bot de pedido", "Pós-venda", "Pesquisa de satisfação"],
  },
  {
    id: "educacao",
    name: "Educação",
    Icon: GraduationCap,
    pain: "“No período de matrícula, o telefone não para e o lead esfria antes do retorno.”",
    uses: [
      "Discador para leads de vestibular e rematrícula",
      "Bot de dúvidas sobre cursos, valores e bolsas",
      "Avisos por URA reversa e WhatsApp",
    ],
    flow: ["Inscrição no site", "Ligação em minutos", "Bot tira dúvidas", "Matrícula"],
  },
]

export function Segments() {
  const [active, setActive] = useState(segments[0].id)
  const seg = segments.find((s) => s.id === active)!

  return (
    <section id="segmentos" className="relative scroll-mt-20 overflow-hidden bg-surface-deep py-24 sm:py-32">
      <div className="pointer-events-none absolute right-0 top-0 h-[520px] w-[520px] rounded-full bg-accent/15 blur-[150px]" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeading
          title="Feita para a rotina do seu segmento."
          description="A mesma plataforma, configurada do jeito que cada operação trabalha."
        />

        <div role="tablist" aria-label="Segmentos" className="mt-12 flex gap-2 overflow-x-auto pb-3">
          {segments.map((s) => {
            const selected = s.id === active
            return (
              <button
                key={s.id}
                role="tab"
                aria-selected={selected}
                onClick={() => setActive(s.id)}
                className={`relative flex shrink-0 items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-medium outline-none transition-colors focus-visible:ring-2 focus-visible:ring-accent-light ${
                  selected ? "border-transparent text-cta-foreground" : "border-white/10 text-white/55 hover:border-white/20 hover:text-white/85"
                }`}
              >
                {selected && <motion.span layoutId="seg-pill" className="absolute inset-0 rounded-full bg-gradient-to-r from-cta-from to-cta-to" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
                <s.Icon className="relative h-4 w-4" />
                <span className="relative">{s.name}</span>
              </button>
            )
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={seg.id}
            role="tabpanel"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 grid gap-10 rounded-3xl border border-white/[0.08] bg-white/[0.02] p-7 sm:p-10 lg:grid-cols-2"
          >
            <div>
              <seg.Icon className="h-9 w-9 text-accent-light" />
              <blockquote className="mt-6 text-balance text-2xl font-medium leading-snug tracking-tight text-white sm:text-[1.7rem]">{seg.pain}</blockquote>
              <p className="mt-6 text-sm text-white/45">Como a Artenes resolve:</p>
              <ul className="mt-3 space-y-3">
                {seg.uses.map((u, i) => (
                  <motion.li
                    key={u}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.15 + i * 0.08 }}
                    className="flex gap-3 text-white/75"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-light" />
                    {u}
                  </motion.li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col justify-center rounded-2xl border border-white/[0.06] bg-surface-panel p-6">
              <p className="text-sm text-white/45">Fluxo típico</p>
              <ol className="mt-5 space-y-0">
                {seg.flow.map((f, i) => (
                  <motion.li
                    key={f}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 + i * 0.12 }}
                    className="relative flex items-center gap-4 pb-6 last:pb-0"
                  >
                    {i < seg.flow.length - 1 && <span className="absolute left-[15px] top-8 h-[calc(100%-24px)] w-px bg-gradient-to-b from-accent-light/50 to-transparent" />}
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-accent-light/40 bg-accent/20 text-xs font-semibold text-white">{i + 1}</span>
                    <span className="text-[15px] text-white/85">{f}</span>
                    {i < seg.flow.length - 1 && <ChevronRight className="ml-auto h-4 w-4 text-white/20" />}
                  </motion.li>
                ))}
              </ol>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
