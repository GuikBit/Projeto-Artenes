"use client"

import { motion, useScroll, useTransform } from "motion/react"
import { useRef } from "react"
import Link from "next/link"
import {
  ArrowRight,
  Target,
  Eye,
  Gem,
  Users,
  Zap,
  ShieldCheck,
  HeartHandshake,
  Rocket,
  BrainCircuit,
  Globe,
  TrendingUp,
} from "lucide-react"
import { HeaderNebula } from "@/components/landing/header-nebula"
import { Footer } from "@/components/artenes/footer"
import logo from "@/public/icon.svg"
import CountUp from "@/components/CountUp"

/* ─── data ─── */
const values = [
  {
    icon: Zap,
    title: "Inovação Constante",
    description: "Pesquisamos e implementamos as mais recentes tecnologias em IA para manter nossos clientes sempre à frente do mercado.",
    color: "#365bd1",
  },
  {
    icon: ShieldCheck,
    title: "Segurança & Privacidade",
    description: "Dados dos nossos clientes são sagrados. Seguimos rigorosamente a LGPD e as melhores práticas de segurança da informação.",
    color: "#22c55e",
  },
  {
    icon: HeartHandshake,
    title: "Parceria Real",
    description: "Não somos apenas um fornecedor — somos parceiros do crescimento do seu negócio, com suporte humano e dedicado.",
    color: "#C74BF2",
  },
  {
    icon: Rocket,
    title: "Resultados Mensuráveis",
    description: "Cada funcionalidade é desenhada para gerar impacto real e mensurável no faturamento e eficiência dos nossos clientes.",
    color: "#F59E0B",
  },
]

const timeline = [
  {
    year: "2021",
    title: "O Início",
    description: "Nascemos da frustração com ferramentas de atendimento fragmentadas. Começamos a construir a plataforma que gostaríamos de usar.",
  },
  {
    year: "2022",
    title: "Primeiros Clientes",
    description: "Lançamos o MVP com discador automático e URA inteligente. Os primeiros 20 clientes validaram a visão do produto.",
  },
  {
    year: "2023",
    title: "IA no Core",
    description: "Integramos inteligência artificial em todas as camadas — agentes de voz, chatbots, análise de sentimento e dashboards preditivos.",
  },
  {
    year: "2024",
    title: "Escala Nacional",
    description: "Ultrapassamos 100 clientes ativos, 500 mil ligações semanais e expandimos para atendimento omnichannel completo.",
  },
  {
    year: "2025",
    title: "O Futuro",
    description: "Lançamento de agentes autônomos com MCP, RAG e Function Calling. A próxima geração de atendimento inteligente.",
  },
]

const metrics = [
  { value: 100, suffix: "+", label: "Clientes ativos" },
  { value: 500, suffix: "K", label: "Ligações por semana" },
  { value: 35, suffix: "%", label: "Aumento em conversões" },
  { value: 99.9, suffix: "%", label: "Uptime garantido" },
]

/* ─── animated section wrapper ─── */
function RevealSection({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

/* ─── page ─── */
export default function SobrePage() {
  const heroRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] })
  const heroOpacity = useTransform(scrollYProgress, [0, 1], [1, 0])
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 0.95])
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 80])

  return (
    <>
      <HeaderNebula logo={logo.src} />

      <main className="bg-surface-dark">
        {/* ════════════════════════════════════════════
            HERO — Cinematic typographic reveal
        ════════════════════════════════════════════ */}
        <section ref={heroRef} className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
          {/* Background layers */}
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute top-1/4 left-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#365bd1]/8 blur-[150px]" />
            <div className="absolute bottom-0 right-0 h-[400px] w-[400px] rounded-full bg-[#C74BF2]/5 blur-[120px]" />
            {/* Grid pattern */}
            <div
              className="absolute inset-0 opacity-[0.025]"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(107,140,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(107,140,255,0.5) 1px, transparent 1px)",
                backgroundSize: "60px 60px",
              }}
            />
          </div>

          <motion.div style={{ opacity: heroOpacity, scale: heroScale, y: heroY }} className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="mb-8 inline-flex items-center gap-2 rounded-full border border-[#365bd1]/20 bg-[#365bd1]/6 px-4 py-1.5"
            >
              <Globe className="h-3.5 w-3.5 text-[#6b8cff]" />
              <span className="text-sm font-medium text-[#6b8cff]">Sobre a Artenes</span>
            </motion.div>

            {/* Headline with staggered word reveal */}
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold tracking-tight text-foreground leading-[1.1]">
              {["Transformamos", "atendimento", "em", "resultados"].map((word, i) => (
                <motion.span
                  key={word}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                  className={`inline-block mr-[0.3em] ${i === 3 ? "bg-gradient-to-r from-accent to-accent-secondary bg-clip-text text-transparent" : ""}`}
                >
                  {word}
                </motion.span>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto mt-8 max-w-2xl text-lg sm:text-xl leading-relaxed text-muted-foreground"
            >
              Somos a empresa por trás da plataforma que une inteligência artificial,
              comunicação omnichannel e automação para revolucionar o atendimento ao cliente no Brasil.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Link
                href="#cta"
                className="group relative overflow-hidden rounded-full px-7 py-3 text-sm font-semibold text-white transition-all duration-300"
              >
                <span className="absolute inset-0 rounded-full bg-gradient-to-r from-[#365bd1] to-[#4a6fe0]" />
                <span className="absolute inset-0 rounded-full opacity-0 transition-opacity duration-300 group-hover:opacity-100" style={{ boxShadow: "0 0 30px rgba(54, 91, 209, 0.4)" }} />
                <span className="relative flex items-center gap-2">
                  Fale com a gente
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                </span>
              </Link>
              <Link
                href="/"
                className="rounded-full border border-white/[0.08] px-7 py-3 text-sm font-medium text-white/60 transition-all duration-300 hover:border-white/[0.15] hover:text-white/90"
              >
                Ver a plataforma
              </Link>
            </motion.div>
          </motion.div>

          {/* Scroll indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.3 }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2"
          >
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="h-10 w-6 rounded-full border border-white/10 flex items-start justify-center pt-2"
            >
              <div className="h-1.5 w-1.5 rounded-full bg-white/30" />
            </motion.div>
          </motion.div>
        </section>

        {/* ════════════════════════════════════════════
            METRICS — Impactful numbers
        ════════════════════════════════════════════ */}
        <section className="relative py-20 sm:py-28 border-y border-white/[0.04]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
              {metrics.map((metric, i) => (
                <RevealSection key={metric.label} delay={i * 0.1} className="text-center">
                  <div className="flex items-baseline justify-center gap-1">
                    <span className="text-5xl sm:text-6xl font-bold bg-gradient-to-r from-accent to-accent-secondary bg-clip-text text-transparent">
                      <CountUp
                        from={0}
                        to={metric.value}
                        separator=","
                        direction="up"
                        duration={1.5}
                        className="text-5xl sm:text-6xl font-bold bg-gradient-to-r from-accent to-accent-secondary bg-clip-text text-transparent"
                      />
                    </span>
                    <span className="text-2xl sm:text-3xl font-bold text-[#6b8cff]">{metric.suffix}</span>
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">{metric.label}</p>
                </RevealSection>
              ))}
            </div>
          </div>
        </section>

        {/* ════════════════════════════════════════════
            MISSION — Asymmetric editorial layout
        ════════════════════════════════════════════ */}
        <section className="relative py-20 sm:py-32 overflow-hidden">
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute top-0 right-1/4 h-[500px] w-[500px] rounded-full bg-[#365bd1]/5 blur-[120px]" />
          </div>

          <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-16 lg:grid-cols-2 lg:gap-24 items-center">
              {/* Left — editorial text */}
              <div>
                <RevealSection>
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#6b8cff] flex items-center gap-2">
                    <div className="h-px w-8 bg-[#365bd1]" />
                    Nossa Missão
                  </span>
                </RevealSection>

                <RevealSection delay={0.1}>
                  <h2 className="mt-6 text-3xl sm:text-4xl font-bold tracking-tight text-foreground leading-tight">
                    Democratizar o acesso à{" "}
                    <span className="bg-gradient-to-r from-accent to-accent-secondary bg-clip-text text-transparent">
                      inteligência artificial
                    </span>{" "}
                    no atendimento ao cliente
                  </h2>
                </RevealSection>

                <RevealSection delay={0.2}>
                  <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
                    Acreditamos que toda empresa, independente do tamanho, merece ter acesso
                    a ferramentas de atendimento de classe mundial. Nossa plataforma foi construída
                    para eliminar a complexidade e entregar resultados reais desde o primeiro dia.
                  </p>
                </RevealSection>

                <RevealSection delay={0.3}>
                  <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
                    Combinamos discador automático com IA, URA inteligente, atendimento omnichannel e
                    agentes virtuais em uma única plataforma integrada — tudo isso com a simplicidade
                    que o dia a dia dos negócios exige.
                  </p>
                </RevealSection>
              </div>

              {/* Right — Mission/Vision/Values cards */}
              <div className="flex flex-col gap-6">
                {[
                  {
                    icon: Target,
                    title: "Missão",
                    text: "Capacitar empresas com tecnologia de atendimento inteligente que gera resultados reais e mensuráveis.",
                    color: "#365bd1",
                  },
                  {
                    icon: Eye,
                    title: "Visão",
                    text: "Ser a plataforma de referência em comunicação empresarial com IA na América Latina até 2027.",
                    color: "#C74BF2",
                  },
                  {
                    icon: Gem,
                    title: "Propósito",
                    text: "Transformar cada interação entre empresas e clientes em uma experiência extraordinária e eficiente.",
                    color: "#22c55e",
                  },
                ].map((item, i) => (
                  <RevealSection key={item.title} delay={i * 0.15}>
                    <div
                      className="group relative overflow-hidden rounded-2xl border p-6 transition-all duration-300 hover:border-opacity-40"
                      style={{
                        borderColor: `${item.color}20`,
                        backgroundColor: `${item.color}04`,
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.borderColor = `${item.color}35`
                        e.currentTarget.style.backgroundColor = `${item.color}08`
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.borderColor = `${item.color}20`
                        e.currentTarget.style.backgroundColor = `${item.color}04`
                      }}
                    >
                      {/* Glow */}
                      <div
                        className="absolute -top-12 -right-12 h-32 w-32 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
                        style={{ backgroundColor: `${item.color}15` }}
                      />
                      <div className="relative z-10 flex items-start gap-4">
                        <div
                          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border"
                          style={{ backgroundColor: `${item.color}12`, borderColor: `${item.color}25` }}
                        >
                          <item.icon className="h-5 w-5" style={{ color: item.color }} />
                        </div>
                        <div>
                          <h3 className="text-base font-semibold text-card-foreground">{item.title}</h3>
                          <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
                        </div>
                      </div>
                    </div>
                  </RevealSection>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ════════════════════════════════════════════
            VALUES — Grid with colored cards
        ════════════════════════════════════════════ */}
        <section className="relative py-20 sm:py-32 bg-[#061028]">
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute bottom-0 left-1/3 h-[400px] w-[400px] rounded-full bg-[#365bd1]/6 blur-[120px]" />
          </div>

          <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <RevealSection className="mx-auto max-w-2xl text-center">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#6b8cff] flex items-center justify-center gap-2">
                <div className="h-px w-8 bg-[#365bd1]" />
                Nossos Valores
                <div className="h-px w-8 bg-[#365bd1]" />
              </span>
              <h2 className="mt-6 text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
                O que nos{" "}
                <span className="bg-gradient-to-r from-accent to-accent-secondary bg-clip-text text-transparent">
                  move
                </span>
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Princípios que guiam cada decisão, cada linha de código e cada interação com nossos clientes.
              </p>
            </RevealSection>

            <div className="mt-16 grid gap-6 sm:grid-cols-2">
              {values.map((value, i) => (
                <RevealSection key={value.title} delay={i * 0.1}>
                  <div
                    className="group relative overflow-hidden rounded-2xl border p-8 transition-all duration-300 h-full"
                    style={{
                      borderColor: `${value.color}15`,
                      backgroundColor: `${value.color}04`,
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = `${value.color}30`
                      e.currentTarget.style.backgroundColor = `${value.color}08`
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = `${value.color}15`
                      e.currentTarget.style.backgroundColor = `${value.color}04`
                    }}
                  >
                    <div
                      className="absolute -bottom-16 -right-16 h-48 w-48 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
                      style={{ backgroundColor: `${value.color}10` }}
                    />
                    <div className="relative z-10">
                      <div
                        className="flex h-12 w-12 items-center justify-center rounded-xl border"
                        style={{ backgroundColor: `${value.color}12`, borderColor: `${value.color}25` }}
                      >
                        <value.icon className="h-6 w-6" style={{ color: value.color }} />
                      </div>
                      <h3 className="mt-5 text-xl font-semibold text-card-foreground">{value.title}</h3>
                      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{value.description}</p>
                    </div>
                  </div>
                </RevealSection>
              ))}
            </div>
          </div>
        </section>

        {/* ════════════════════════════════════════════
            TIMELINE — Company journey
        ════════════════════════════════════════════ */}
        <section className="relative py-20 sm:py-32 overflow-hidden">
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute top-1/2 left-0 h-[500px] w-[500px] -translate-y-1/2 rounded-full bg-[#C74BF2]/4 blur-[150px]" />
          </div>

          <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <RevealSection className="mx-auto max-w-2xl text-center">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#6b8cff] flex items-center justify-center gap-2">
                <div className="h-px w-8 bg-[#365bd1]" />
                Nossa Jornada
                <div className="h-px w-8 bg-[#365bd1]" />
              </span>
              <h2 className="mt-6 text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
                De uma ideia à{" "}
                <span className="bg-gradient-to-r from-accent to-accent-secondary bg-clip-text text-transparent">
                  referência em IA
                </span>
              </h2>
            </RevealSection>

            <div className="relative mt-16">
              {/* Vertical line */}
              <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-[#365bd1]/30 via-[#365bd1]/10 to-transparent sm:-translate-x-px" />

              <div className="flex flex-col gap-12">
                {timeline.map((item, i) => {
                  const isLeft = i % 2 === 0
                  return (
                    <RevealSection key={item.year} delay={i * 0.1}>
                      <div className={`relative flex items-start gap-8 sm:gap-0 ${isLeft ? "sm:flex-row" : "sm:flex-row-reverse"}`}>
                        {/* Content */}
                        <div className={`flex-1 pl-12 sm:pl-0 ${isLeft ? "sm:pr-16 sm:text-right" : "sm:pl-16 sm:text-left"}`}>
                          <span className="text-xs font-semibold uppercase tracking-wider text-[#6b8cff]">{item.year}</span>
                          <h3 className="mt-2 text-xl font-semibold text-card-foreground">{item.title}</h3>
                          <p className="mt-2 text-sm leading-relaxed text-muted-foreground max-w-md inline-block">{item.description}</p>
                        </div>

                        {/* Dot */}
                        <div className="absolute left-4 sm:left-1/2 sm:-translate-x-1/2 top-1 flex items-center justify-center">
                          <div className="h-3 w-3 rounded-full border-2 border-[#365bd1] bg-surface-dark" />
                        </div>

                        {/* Spacer for the other side */}
                        <div className="hidden sm:block flex-1" />
                      </div>
                    </RevealSection>
                  )
                })}
              </div>
            </div>
          </div>
        </section>

        {/* ════════════════════════════════════════════
            WHY US — Differentiators
        ════════════════════════════════════════════ */}
        <section className="relative py-20 sm:py-32 bg-[#061028]">
          <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <RevealSection className="mx-auto max-w-2xl text-center">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#6b8cff] flex items-center justify-center gap-2">
                <div className="h-px w-8 bg-[#365bd1]" />
                Por que a Artenes
                <div className="h-px w-8 bg-[#365bd1]" />
              </span>
              <h2 className="mt-6 text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
                Construído por quem{" "}
                <span className="bg-gradient-to-r from-accent to-accent-secondary bg-clip-text text-transparent">
                  entende o problema
                </span>
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Nossa equipe viveu os desafios do atendimento ao cliente antes de resolvê-los.
              </p>
            </RevealSection>

            <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  icon: BrainCircuit,
                  title: "IA em Todas as Camadas",
                  description: "Não é um chatbot genérico. Nossa IA permeia voz, texto, análise de dados e tomada de decisão com contexto real.",
                },
                {
                  icon: Globe,
                  title: "Omnichannel de Verdade",
                  description: "WhatsApp, Telegram, Instagram, Facebook, Email, Telefone — tudo em uma única interface com histórico unificado.",
                },
                {
                  icon: TrendingUp,
                  title: "ROI Comprovado",
                  description: "Nossos clientes reportam em média 35% de aumento em conversões e 60% de redução no tempo de atendimento.",
                },
                {
                  icon: Users,
                  title: "Suporte Humano",
                  description: "Atendimento real, com pessoas reais, que entendem do produto. Sem filas intermináveis ou bots genéricos.",
                },
                {
                  icon: ShieldCheck,
                  title: "Infraestrutura Robusta",
                  description: "99.9% de uptime com servidores redundantes, backups automáticos e conformidade total com LGPD.",
                },
                {
                  icon: Rocket,
                  title: "Evolução Contínua",
                  description: "Releases semanais com melhorias. Nosso roadmap é construído junto com nossos clientes e suas necessidades.",
                },
              ].map((item, i) => (
                <RevealSection key={item.title} delay={i * 0.08}>
                  <div className="group relative overflow-hidden rounded-2xl border border-white/[0.04] p-6 transition-all duration-300 hover:border-[#365bd1]/20 hover:bg-white/[0.02] h-full">
                    <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#365bd1]/10 border border-[#365bd1]/20">
                      <item.icon className="h-5 w-5 text-[#6b8cff]" />
                    </div>
                    <h3 className="text-base font-semibold text-card-foreground">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
                  </div>
                </RevealSection>
              ))}
            </div>
          </div>
        </section>

        {/* ════════════════════════════════════════════
            CTA — Final call to action
        ════════════════════════════════════════════ */}
        <section id="cta" className="relative py-20 sm:py-32 overflow-hidden">
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute top-1/2 left-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#365bd1]/8 blur-[150px]" />
            <div className="absolute bottom-0 right-1/4 h-[300px] w-[300px] rounded-full bg-[#C74BF2]/5 blur-[100px]" />
          </div>

          <div className="relative z-10 mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
            <RevealSection>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground leading-tight">
                Pronto para transformar seu{" "}
                <span className="bg-gradient-to-r from-accent to-accent-secondary bg-clip-text text-transparent">
                  atendimento
                </span>
                ?
              </h2>
            </RevealSection>

            <RevealSection delay={0.1}>
              <p className="mx-auto mt-6 max-w-xl text-lg text-muted-foreground">
                Converse com nosso time e descubra como a Artenes pode acelerar seus resultados.
                Sem compromisso, sem burocracia.
              </p>
            </RevealSection>

            <RevealSection delay={0.2}>
              <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link
                  href="#"
                  className="group relative overflow-hidden rounded-full px-8 py-3.5 text-sm font-semibold text-white transition-all duration-300"
                >
                  <span className="absolute inset-0 rounded-full bg-gradient-to-r from-[#365bd1] to-[#4a6fe0]" />
                  <span className="absolute inset-0 rounded-full opacity-0 transition-opacity duration-300 group-hover:opacity-100" style={{ boxShadow: "0 0 30px rgba(54, 91, 209, 0.4)" }} />
                  <span className="relative flex items-center gap-2">
                    Agendar uma demonstração
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                  </span>
                </Link>
                <Link
                  href="mailto:contato@artenes.com"
                  className="rounded-full border border-white/[0.08] px-8 py-3.5 text-sm font-medium text-white/60 transition-all duration-300 hover:border-white/[0.15] hover:text-white/90"
                >
                  contato@artenes.com
                </Link>
              </div>
            </RevealSection>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}
