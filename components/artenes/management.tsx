"use client"

import { motion, useInView } from "motion/react"
import { useEffect, useRef, useState } from "react"
import { BarChart3, Ear, FileAudio, ListChecks, Plug, ShieldCheck } from "lucide-react"
import SpotlightCard from "@/components/SpotlightCard"
import CountUp from "@/components/CountUp"
import { SectionHeading } from "./section-heading"

const agents = [
  { name: "Paula", status: "Em ligação", time: "04:12", tone: "bg-emerald-400" },
  { name: "Diego", status: "WhatsApp (3)", time: "—", tone: "bg-[#25D366]" },
  { name: "Marina", status: "Pausa café", time: "06:40", tone: "bg-amber-300" },
  { name: "Lucas", status: "Em ligação", time: "01:05", tone: "bg-emerald-400" },
  { name: "Renata", status: "Disponível", time: "—", tone: "bg-accent-light" },
]

function Wallboard() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true })
  const [bars, setBars] = useState([42, 64, 38, 80, 56, 70, 48, 90, 62, 74, 52, 86])

  useEffect(() => {
    if (!inView) return
    const id = setInterval(() => setBars((b) => [...b.slice(1), 35 + Math.round(Math.random() * 60)]), 1400)
    return () => clearInterval(id)
  }, [inView])

  return (
    <div ref={ref} className="mt-6 grid gap-4 sm:grid-cols-[1.1fr_1fr]">
      <div className="space-y-1.5">
        {agents.map((a) => (
          <div key={a.name} className="flex items-center gap-3 rounded-lg bg-white/[0.03] px-3 py-2 text-xs">
            <span className={`h-2 w-2 rounded-full ${a.tone}`} />
            <span className="w-14 font-medium text-white/85">{a.name}</span>
            <span className="flex-1 text-white/50">{a.status}</span>
            <span className="tabular-nums text-white/40">{a.time}</span>
          </div>
        ))}
      </div>
      <div className="flex flex-col rounded-xl bg-white/[0.03] p-3">
        <div className="flex items-baseline justify-between text-xs text-white/50">
          Nível de serviço
          <span className="text-xl font-semibold text-white">
            {inView ? <CountUp to={92} duration={1.6} /> : 0}%
          </span>
        </div>
        <div className="mt-auto flex h-24 items-end gap-1 pt-3">
          {bars.map((h, i) => (
            <motion.span key={i} className="flex-1 rounded-sm bg-gradient-to-t from-accent to-accent-light" animate={{ height: `${h}%` }} transition={{ type: "spring", stiffness: 140, damping: 18 }} />
          ))}
        </div>
      </div>
    </div>
  )
}

const items = [
  { Icon: FileAudio, title: "Gravação de chamadas", text: "Ouça qualquer ligação pelo histórico do cliente e use nas avaliações de qualidade." },
  { Icon: BarChart3, title: "Relatórios por fila e agente", text: "Tempo de espera, abandono, nível de serviço e conversão, com exportação." },
  { Icon: ListChecks, title: "Campanhas e mailing", text: "Importe listas, distribua por equipe e acompanhe o resultado de cada contato." },
  { Icon: Plug, title: "API e webhooks", text: "Conecte seu CRM, ERP ou sistema de cobrança para consultar e registrar dados." },
  { Icon: ShieldCheck, title: "Permissões e LGPD", text: "Perfis de acesso por equipe e controle de quem vê cada conversa e gravação." },
]

export function Management() {
  return (
    <section id="gestao" className="relative scroll-mt-20 bg-surface-dark py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeading title="O supervisor vê a operação inteira." highlight="Em tempo real." description="Status de cada agente, filas, pausas e indicadores na mesma tela, para agir antes do cliente reclamar." />

        <div className="mt-14 grid gap-4 lg:grid-cols-3">
          <SpotlightCard className="border border-white/[0.08] bg-surface-panel p-7 lg:col-span-2 lg:row-span-2" spotlightColor="rgba(var(--accent-rgb), 0.18)">
            <Ear className="h-6 w-6 text-accent-light" />
            <h3 className="mt-4 text-xl font-semibold text-white">Painel de supervisão</h3>
            <p className="mt-2 max-w-[52ch] text-sm leading-relaxed text-white/55">
              Acompanhe cada agente, entre em uma ligação para orientar sem o cliente ouvir e redistribua filas quando o volume aperta.
            </p>
            <Wallboard />
          </SpotlightCard>

          {items.map((it) => (
            <SpotlightCard key={it.title} className="border border-white/[0.08] bg-surface-panel p-6" spotlightColor="rgba(var(--accent-rgb), 0.18)">
              <it.Icon className="h-5 w-5 text-accent-light" />
              <h3 className="mt-3 font-semibold text-white">{it.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-white/55">{it.text}</p>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  )
}
