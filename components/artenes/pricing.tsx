"use client"

import { AnimatePresence, motion } from "motion/react"
import { useState } from "react"
import { Building2, Check, Minus } from "lucide-react"
import { SectionHeading } from "./section-heading"
import { PrimaryCta } from "./cta-buttons"
import Link from "next/link"

type Billing = "mensal" | "anual"

/* Valores herdados da versão anterior da página: revise antes de publicar. */
const plans = [
  {
    name: "Essencial",
    seats: "Até 2 posições de atendimento",
    price: 369,
    list: 449,
    description: "Para começar a atender todos os canais digitais em uma só tela.",
    features: [
      { name: "WhatsApp, Instagram, Messenger, Telegram e webchat", on: true },
      { name: "Bots de pré e pós-atendimento", on: true },
      { name: "Editor visual de fluxos", on: true },
      { name: "Filas, etiquetas e respostas rápidas", on: true },
      { name: "Relatórios de atendimento", on: true },
      { name: "Telefonia, URA e discador", on: false },
    ],
  },
  {
    name: "Profissional",
    seats: "Até 6 posições de atendimento",
    price: 799,
    list: 949,
    featured: true,
    description: "Voz e chat juntos, com discador para a equipe comercial.",
    features: [
      { name: "Tudo do Essencial", on: true },
      { name: "Telefonia com URA e filas de voz", on: true },
      { name: "Discador automático e power", on: true },
      { name: "Gravação de chamadas", on: true },
      { name: "Painel de supervisão em tempo real", on: true },
      { name: "Preditivo e URA reversa", on: false },
    ],
  },
  {
    name: "Operação",
    seats: "Até 15 posições de atendimento",
    price: 1579,
    list: 1929,
    description: "Para operações de volume que precisam de escala e integração.",
    features: [
      { name: "Tudo do Profissional", on: true },
      { name: "Discador preditivo", on: true },
      { name: "URA reversa", on: true },
      { name: "API e webhooks", on: true },
      { name: "Agente de voz com IA", on: true },
      { name: "Suporte prioritário", on: true },
    ],
  },
]

const brl = (v: number) => v.toLocaleString("pt-BR")

export function Pricing() {
  const [billing, setBilling] = useState<Billing>("anual")
  const factor = billing === "mensal" ? 1.2 : 1

  return (
    <section id="planos" className="relative scroll-mt-20 overflow-hidden bg-pricing-bg py-24 sm:py-32">
      <div className="pointer-events-none absolute left-1/2 top-0 h-[400px] w-[800px] -translate-x-1/2 rounded-full bg-accent/20 blur-[150px]" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col items-center">
          <SectionHeading align="center" title="Planos por tamanho de operação." description="Comece com o que precisa hoje e mude de plano quando a equipe crescer." />

          <div role="radiogroup" aria-label="Forma de pagamento" className="mt-8 inline-flex rounded-full border border-white/10 bg-white/[0.04] p-1">
            {(["mensal", "anual"] as const).map((b) => (
              <button
                key={b}
                role="radio"
                aria-checked={billing === b}
                onClick={() => setBilling(b)}
                className={`relative rounded-full px-5 py-2 text-sm font-medium outline-none transition-colors focus-visible:ring-2 focus-visible:ring-accent-light ${billing === b ? "text-white" : "text-white/50 hover:text-white/80"}`}
              >
                {billing === b && <motion.span layoutId="billing" className="absolute inset-0 rounded-full bg-accent/50" transition={{ type: "spring", stiffness: 400, damping: 32 }} />}
                <span className="relative">{b === "mensal" ? "Mensal" : "Anual, com desconto"}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {plans.map((p) => {
            const price = Math.round(p.price * factor)
            const list = Math.round(p.list * factor)
            return (
              <div
                key={p.name}
                className={`relative flex flex-col rounded-3xl border p-7 ${
                  p.featured ? "border-accent-light/50 bg-gradient-to-b from-accent/20 to-pricing-card shadow-[0_30px_100px_-40px_rgba(var(--accent-light-rgb),0.7)]" : "border-white/[0.08] bg-pricing-card"
                }`}
              >
                {p.featured && (
                  <span className="absolute -top-3 left-7 rounded-full bg-gradient-to-r from-cta-from to-cta-to px-3 py-1 text-xs font-semibold text-cta-foreground">Recomendado</span>
                )}
                <h3 className="text-xl font-semibold text-white">{p.name}</h3>
                <p className="mt-1 text-sm text-accent-light">{p.seats}</p>
                <p className="mt-3 text-sm text-white/55">{p.description}</p>

                <div className="mt-6">
                  <span className="text-sm text-white/35 line-through">R$ {brl(list)}</span>
                  <div className="flex items-baseline gap-1">
                    <span className="text-lg text-white/70">R$</span>
                    <span className="relative inline-flex overflow-hidden text-5xl font-semibold tracking-tight text-white">
                      <AnimatePresence mode="popLayout" initial={false}>
                        <motion.span key={price} initial={{ y: "100%", opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: "-100%", opacity: 0 }} transition={{ type: "spring", stiffness: 300, damping: 28 }}>
                          {brl(price)}
                        </motion.span>
                      </AnimatePresence>
                    </span>
                    <span className="text-sm text-white/45">/mês</span>
                  </div>
                </div>

                <ul className="mt-6 space-y-3 border-t border-white/[0.08] pt-6">
                  {p.features.map((f) => (
                    <li key={f.name} className={`flex items-start gap-2.5 text-sm ${f.on ? "text-white/80" : "text-white/30"}`}>
                      {f.on ? <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent-light" /> : <Minus className="mt-0.5 h-4 w-4 shrink-0" />}
                      {f.name}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-8">
                  {p.featured ? (
                    <PrimaryCta className="w-full">Quero este plano</PrimaryCta>
                  ) : (
                    <Link
                      href="#demo"
                      className="flex w-full items-center justify-center rounded-full border border-white/15 px-6 py-3 text-[15px] font-medium text-white/85 outline-none transition-colors hover:border-white/30 hover:bg-white/[0.04] focus-visible:ring-2 focus-visible:ring-accent-light"
                    >
                      Quero este plano
                    </Link>
                  )}
                </div>
              </div>
            )
          })}
        </div>

        <div className="mt-5 flex flex-col items-start justify-between gap-5 rounded-3xl border border-white/[0.08] bg-pricing-card p-6 sm:flex-row sm:items-center sm:p-7">
          <div className="flex items-center gap-4">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-accent-light/30 bg-accent/15">
              <Building2 className="h-6 w-6 text-accent-light" />
            </span>
            <div>
              <h3 className="font-semibold text-white">Mais de 15 posições?</h3>
              <p className="text-sm text-white/55">Montamos uma proposta para o tamanho e o volume da sua operação.</p>
            </div>
          </div>
          <PrimaryCta>Pedir proposta</PrimaryCta>
        </div>
      </div>
    </section>
  )
}
