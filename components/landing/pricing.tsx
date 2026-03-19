"use client"

import { useState } from "react"
import { Users, Check, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { motion } from "motion/react"
import { AnimatedPrice } from "../AnimatedPrice"

type BillingPeriod = "yearly" | "monthly"

interface PricingTier {
  name: string
  originalPrice: number
  discountedPrice: number
  description: string
  features: { name: string; included: boolean }[]
}

const freeFeatures = [
  { name: "Atendimento omnichannel", included: true },
  { name: "1 canal de atendimento", included: true },
  { name: "Chatbot básico", included: true },
  { name: "100 mensagens/mês", included: true },
  { name: "Relatórios básicos", included: true },
//   { name: "Discador automático", included: false },
//   { name: "URA inteligente", included: false },
//   { name: "Chamadas de voz com IA", included: false },
//   { name: "Integrações CRM", included: false },
//   { name: "Suporte prioritário", included: false },
]

const plusTiers: PricingTier[] = [
  {
    name: "BáSICO",
    originalPrice: 449,
    discountedPrice: 369,
    description: "Pacote de 2 licenças — todos os recursos, sem limites. Ideal para profissionais autônomos.",
    features: [
      { name: "Atendimento omnichannel", included: true },
      { name: "Canais ilimitados", included: true },
      { name: "Chatbot IA avançado", included: true },
      { name: "Mensagens ilimitadas", included: true },
      { name: "Relatórios avançados", included: true },
      { name: "Discador automático", included: true },
      { name: "URA inteligente", included: true },
      { name: "Integrações CRM", included: true },
      { name: "Chamadas de voz com IA", included: false },      
      { name: "Suporte prioritário", included: false },
    ],
  },
  {
    name: "PLUS",
    originalPrice: 949,
    discountedPrice: 799,
    description: "Pacote de até 6 licenças de contas Plus. Ideal para equipes pequenas que buscam eficiência.",
    features: [
      { name: "Atendimento omnichannel", included: true },
      { name: "Canais ilimitados", included: true },
      { name: "Chatbot IA avançado", included: true },
      { name: "Mensagens ilimitadas", included: true },
      { name: "Relatórios avançados", included: true },
      { name: "Discador automático", included: true },
      { name: "URA inteligente", included: true },
      { name: "Integrações CRM", included: true },
      { name: "Chamadas de voz com IA", included: false },    
      { name: "Suporte prioritário", included: false },
    ],
  },
  {
    name: "EQUIPE",
    originalPrice: 1929,
    discountedPrice: 1579,
    description: "Pacote de até 15 licenças de contas Equipe. Colabore em um espaço compartilhado.",
    features: [
      { name: "Tudo do Plus +", included: true },
      { name: "2 a 6 contas incluídas", included: true },
      { name: "Chamadas de voz com IA", included: true },
      { name: "Workspace compartilhado", included: true },
      { name: "Relatórios por agente", included: true },
      { name: "Gravação de chamadas", included: true },
      { name: "Agendamento inteligente", included: true },
      { name: "Automação de email e SMS", included: true },
      { name: "Todas as integrações", included: true },
      { name: "Suporte prioritário 24/7", included: true },
    ],
  },
]

export function Pricing() {
  const [billingPeriod, setBillingPeriod] = useState<BillingPeriod>("monthly")

  const getPriceMultiplier = () => (billingPeriod === "monthly" ? 1.2 : 1)

  return (
    <section id="pricing" className="py-20 sm:py-32 border bg-pricing-bg">
      <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Escolha o{" "}
            <span className="bg-gradient-to-r from-accent to-accent-secondary bg-clip-text text-transparent">
              plano ideal
            </span>{" "}
            para você
          </h2>
          
          {/* Badge de desconto */}
          <div className="mt-6 inline-flex items-center rounded-full border border-border bg-secondary/50 px-4 py-1.5 text-sm text-muted-foreground">
            Desconto por tempo limitado
          </div>
        </div>

        {/* Cards Container */}
        <div className="mt-12 grid gap-6 lg:grid-cols-7">
          {/* Free Plan Card */}
          <div className="relative lg:col-span-2 overflow-hidden rounded-3xl border border-border p-8 bg-surface-card">
            <div className="flex flex-col h-full">
              <h3 className="text-2xl font-semibold italic text-card-foreground">
                Gratuito
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Comece a explorar. Uma experiência completa para uso ocasional.
              </p>

              <div className="mt-8">
                <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  INICIAL
                </span>
                <div className="mt-1">
                  <span className="text-5xl font-bold text-card-foreground">R$0</span>
                </div>
                <p className="mt-4 text-sm text-muted-foreground">
                  Explore todos os recursos disponíveis com limite de conteúdo.
                </p>
              </div>

              {/* Recursos */}
              <div className="mt-6 space-y-2.5 border-t border-border pt-6">
                {freeFeatures.map((feature) => (
                  <div key={feature.name} className="flex items-center gap-2.5">
                    {feature.included ? (
                      <Check className="h-4 w-4 shrink-0 text-accent" />
                    ) : (
                      <X className="h-4 w-4 shrink-0 text-muted-foreground/40" />
                    )}
                    <span className={`text-sm ${feature.included ? "text-card-foreground" : "text-muted-foreground/50"}`}>
                      {feature.name}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-auto pt-8">
                <Button
                  variant="outline"
                  className="w-full rounded-full border-border bg-transparent text-card-foreground hover:bg-secondary"
                >
                  Cadastrar
                </Button>
              </div>
            </div>
          </div>

          {/* Plus Plan Card */}
          <div className="relative lg:col-span-5 overflow-hidden rounded-3xl border border-border p-8 bg-surface-card">
            <div className="flex flex-col h-full">
              {/* Header with badge and toggle */}
              <div className="flex items-start justify-between">
                <span className="inline-flex items-center rounded-md px-3 py-1 text-sm font-medium text-black bg-accent">
                  Plus
                </span>
                
                {/* Billing Toggle */}
                <div className="relative inline-flex items-center rounded-full bg-secondary p-1">
                  <button
                    onClick={() => setBillingPeriod("monthly")}
                    className={`relative z-10 rounded-full px-3 py-1 text-sm font-medium transition-colors duration-200 ${
                      billingPeriod === "monthly"
                        ? "text-black"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    Mensal
                  </button>
                  <button
                    onClick={() => setBillingPeriod("yearly")}
                    className={`relative z-10 rounded-full px-3 py-1 text-sm font-medium transition-colors duration-200 ${
                      billingPeriod === "yearly"
                        ? "text-black"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    Anual
                  </button>
                  <motion.div
                    layoutId="billing-toggle-indicator"
                    className="absolute top-1 bottom-1 rounded-full bg-accent"
                    style={{
                      left: billingPeriod === "monthly" ? "4px" : undefined,
                      right: billingPeriod === "yearly" ? "4px" : undefined,
                      width: billingPeriod === "monthly" ? "calc(50% - 4px)" : "calc(50% - 4px)",
                    }}
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                </div>
              </div>

              <p className="mt-4 text-sm text-muted-foreground">
                Para seu fluxo de trabalho diário. Remova todos os limites e faça do sistema sua casa criativa.
              </p>

              {/* Pricing Tiers */}
              <div className="mt-6 grid gap-6 sm:grid-cols-3 ">
                {plusTiers.map((tier) => {
                  const finalPrice = Math.round(tier.discountedPrice * getPriceMultiplier())
                  const originalPrice = Math.round(tier.originalPrice * getPriceMultiplier())
                  
                  return (
                    <div key={tier.name} className="flex flex-col">
                      <span className="text-xs font-medium uppercase tracking-wider flex items-center gap-3 text-accent">
                        <div className="h-1 w-6 rounded-2xl bg-accent"></div>
                        {tier.name}
                      </span>
                      <div className="mt-1 flex items-baseline gap-2">
                        <AnimatedPrice value={originalPrice} className="text-sm" />
                      </div>
                      <div className="flex items-baseline gap-1">
                        <AnimatedPrice value={finalPrice} gradient className="text-4xl font-bold" />
                        <span className="text-sm text-muted-foreground">/mês</span>
                      </div>
                      <p className="mt-3 text-sm text-muted-foreground">
                        {tier.description}
                      </p>

                      {/* Recursos do tier */}
                      <div className="mt-4 space-y-2 border-t border-border pt-4">
                        {tier.features.map((feature) => (
                          <div key={feature.name} className="flex items-center gap-2">
                            {feature.included ? (
                              <Check className="h-3.5 w-3.5 shrink-0 text-accent" />
                            ) : (
                              <X className="h-3.5 w-3.5 shrink-0 text-muted-foreground/40" />
                            )}
                            <span className={`text-xs ${feature.included ? "text-card-foreground" : "text-muted-foreground/50"}`}>
                              {feature.name}
                            </span>
                          </div>
                        ))}
                      </div>

                      <Button
                        className="mt-4 w-full rounded-full bg-secondary text-secondary-foreground hover:bg-secondary/80"
                      >
                        Começar
                      </Button>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Big Team Section */}
        <div className="mt-6 rounded-3xl border border-border p-6 bg-surface-card">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row ">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-secondary">
                <Users className="h-6 w-6 text-muted-foreground" />
              </div>
              <div>
                <h4 className="font-semibold text-card-foreground">Time grande?</h4>
                <p className="text-sm text-muted-foreground">
                  Desconto disponível para grupos de até 15 pessoas.
                </p>
              </div>
            </div>
            <Button
              variant="outline"
              className="rounded-full border-border bg-transparent text-card-foreground hover:bg-secondary"
            >
              Fale Conosco
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
