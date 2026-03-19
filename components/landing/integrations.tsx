"use client"

import { MessageCircle, Send, Instagram, Facebook, Phone, Mail, BrainCircuit, Mic, MessageSquare, FileAudio, HeartPulse, BarChart3, BellRing, Sparkles, type LucideIcon } from "lucide-react"
import { LaserFlow } from "../LaserFlow"
import Radar from "../Radar"
import LogoLoop, { type LogoItem } from "../LogoLoop"
import { useThemeColors } from "@/hooks/use-theme-colors"

interface Integration {
  icon: LucideIcon
  name: string
  description: string
  status: string
  color: string
  glowColor: string
  connections: string[]
}

const integrations: Integration[] = [
  {
    icon: MessageCircle,
    name: "WhatsApp",
    description: "API oficial do WhatsApp Business com chatbot IA, envio em massa e atendimento automatizado.",
    status: "Nativa",
    color: "#25D366",
    glowColor: "rgba(37, 211, 102, 0.12)",
    connections: ["Chatbot IA", "Envio em massa", "Catálogo"],
  },
  {
    icon: Send,
    name: "Telegram",
    description: "Bot integrado com Telegram para atendimento, notificações e automação de comandos.",
    status: "Nativa",
    color: "#26A5E4",
    glowColor: "rgba(38, 165, 228, 0.12)",
    connections: ["Bot commands", "Notificações", "Grupos"],
  },
  {
    icon: Instagram,
    name: "Instagram",
    description: "Respostas automáticas em DMs e comentários. Integração com Stories e Reels.",
    status: "Nativa",
    color: "#E4405F",
    glowColor: "rgba(228, 64, 95, 0.12)",
    connections: ["DMs", "Comentários", "Stories"],
  },
  {
    icon: Facebook,
    name: "Facebook",
    description: "Messenger integrado com IA, respostas em comentários e gerenciamento de página.",
    status: "Nativa",
    color: "#1877F2",
    glowColor: "rgba(24, 119, 242, 0.12)",
    connections: ["Messenger", "Comentários", "Leads Ads"],
  },
  {
    icon: Phone,
    name: "Telefonia VoIP",
    description: "Discador automático, URA inteligente, gravação de chamadas e integração com PABX.",
    status: "Nativa",
    color: "#8B5CF6",
    glowColor: "rgba(139, 92, 246, 0.12)",
    connections: ["Discador", "URA", "Gravação"],
  },
  {
    icon: Mail,
    name: "Email",
    description: "Campanhas automatizadas via SMTP, templates responsivos e tracking de abertura.",
    status: "Nativa",
    color: "#F59E0B",
    glowColor: "rgba(245, 158, 11, 0.12)",
    connections: ["SMTP", "Templates", "Tracking"],
  },
]

const aiFeatures = [
  {
    icon: Mic,
    title: "Agente de IA na Voz",
    description: "Atendimento por voz com contexto completo do cliente, busca MCP e tools personalizadas para resolver demandas em tempo real.",
  },
  {
    icon: MessageSquare,
    title: "Agente de IA no WhatsApp",
    description: "Atendimento inteligente via WhatsApp com contexto, busca MCP e tools para respostas precisas e automatizadas.",
  },
  {
    icon: FileAudio,
    title: "Transcrição de Chamadas",
    description: "Todas as chamadas gravadas são transcritas automaticamente pela IA, gerando resumos e insights acionáveis.",
  },
  {
    icon: HeartPulse,
    title: "Análise de Sentimento",
    description: "IA analisa o sentimento do cliente em tempo real durante interações, alertando a equipe sobre situações críticas.",
  },
  {
    icon: BarChart3,
    title: "Dashboards Inteligentes",
    description: "Análise de dados com IA que gera dashboards dinâmicos e insights automáticos a partir dos dados do sistema.",
  },
  {
    icon: BellRing,
    title: "Alertas de Oportunidades",
    description: "IA identifica padrões e gera alertas proativos de oportunidades de venda, upsell e retenção de clientes.",
  },
]

const externalPlatforms: LogoItem[] = [
  { src: "/logos/hubspot.svg", alt: "HubSpot" },
  { src: "/logos/zoho.svg", alt: "Zoho CRM" },
  { src: "/logos/zapier.svg", alt: "Zapier" },
  { src: "/logos/trello.svg", alt: "Trello" },
  { src: "/logos/jira.svg", alt: "Jira" },
  { src: "/logos/notion.svg", alt: "Notion" },
  { src: "/logos/google-calendar.svg", alt: "Google Calendar" },
  { src: "/logos/google-sheets.svg", alt: "Google Sheets" },
  { src: "/logos/stripe.svg", alt: "Stripe" },
  { src: "/logos/intercom.svg", alt: "Intercom" },
  { src: "/logos/airtable.svg", alt: "Airtable" },
  { src: "/logos/zendesk.svg", alt: "Zendesk" },
  { src: "/logos/asana.svg", alt: "Asana" },
  { src: "/logos/mailchimp.svg", alt: "Mailchimp" },
]

/* Ícone de conexão animado (pulso) */
function PulseRing({ color }: { color: string }) {
  return (
    <span className="relative flex h-2.5 w-2.5">
      <span
        className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-50"
        style={{ backgroundColor: color }}
      />
      <span
        className="relative inline-flex h-2.5 w-2.5 rounded-full"
        style={{ backgroundColor: color }}
      />
    </span>
  )
}

/* SVG decorativo de "circuito" que conecta ao ícone */
function CircuitLines({ color }: { color: string }) {
  return (
    <svg
      className="absolute inset-0 w-full h-full opacity-[0.06] group-hover:opacity-[0.12] transition-opacity duration-500 pointer-events-none"
      viewBox="0 0 200 120"
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id={`circ-${color.replace("#", "")}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity={0.8} />
          <stop offset="100%" stopColor={color} stopOpacity={0} />
        </linearGradient>
      </defs>
      {/* Linhas de circuito */}
      <path d="M0,30 H40 V60 H80" stroke={`url(#circ-${color.replace("#", "")})`} strokeWidth="1" fill="none" />
      <path d="M0,70 H30 V90 H70 V70 H110" stroke={`url(#circ-${color.replace("#", "")})`} strokeWidth="1" fill="none" />
      <path d="M160,0 V40 H120 V70" stroke={`url(#circ-${color.replace("#", "")})`} strokeWidth="1" fill="none" />
      <path d="M200,50 H170 V80 H140" stroke={`url(#circ-${color.replace("#", "")})`} strokeWidth="1" fill="none" />
      {/* Dots nos nós */}
      <circle cx="40" cy="30" r="2" fill={color} opacity={0.4} />
      <circle cx="80" cy="60" r="2" fill={color} opacity={0.4} />
      <circle cx="110" cy="70" r="2" fill={color} opacity={0.4} />
      <circle cx="170" cy="50" r="2" fill={color} opacity={0.4} />
      <circle cx="120" cy="40" r="2" fill={color} opacity={0.4} />
    </svg>
  )
}

export function Integrations() {
  const themeColors = useThemeColors()
  return (
    <section id="integrations" className="relative py-20 sm:py-32 overflow-hidden bg-surface-dark">
      {/* LaserFlow background */}
      <div className="absolute inset-0 z-0 opacity-10">
        <Radar
          speed={1}
          scale={0.5}
          ringCount={10}
          spokeCount={10}
          ringThickness={0.05}
          spokeThickness={0.01}
          sweepSpeed={1}
          sweepWidth={2}
          sweepLobes={1}
          color={themeColors.accent}
          backgroundColor={themeColors.surfaceDark}
          falloff={2}
          brightness={1}
          enableMouseInteraction
          mouseInfluence={0.1}
        />
      </div>
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            <span className="bg-gradient-to-r from-accent to-accent-secondary bg-clip-text text-transparent">
              Integrações nativas
            </span>
          </h2>
          <p className="mt-4 text-pretty text-lg text-muted-foreground">
            Conecte todos os seus canais de atendimento em uma única plataforma omnichannel.
          </p>
        </div>

        {/* Integrations Grid */}
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {integrations.map((integration, idx) => (
            <article
              key={integration.name}
              className="group relative overflow-hidden rounded-2xl border backdrop-blur-sm p-6 transition-all duration-300"
              style={{
                borderColor: `${integration.color}20`,
                backgroundColor: `${integration.color}06`,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = `${integration.color}40`
                e.currentTarget.style.backgroundColor = `${integration.color}0a`
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = `${integration.color}20`
                e.currentTarget.style.backgroundColor = `${integration.color}06`
              }}
            >
              {/* Circuito decorativo de fundo */}
              <CircuitLines color={integration.color} />

              {/* Glow de fundo */}
              <div
                className="absolute -bottom-8 -right-8 w-36 h-36 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
                style={{ backgroundColor: integration.glowColor }}
              />

              {/* Conteúdo */}
              <div className="relative z-10">
                {/* Header: ícone + status */}
                <div className="flex items-start justify-between mb-4">
                  <div
                    className="flex h-12 w-12 items-center justify-center rounded-xl border transition-all duration-300"
                    style={{
                      backgroundColor: `${integration.color}15`,
                      borderColor: `${integration.color}30`,
                      color: integration.color,
                    }}
                  >
                    <integration.icon className="h-6 w-6" />
                  </div>
                  {/* Badge de status */}
                  <div className="flex items-center gap-1.5 rounded-full px-2.5 py-1" style={{ backgroundColor: `${integration.color}12` }}>
                    <PulseRing color={integration.color} />
                    <span className="text-[10px] font-semibold uppercase tracking-wider" style={{ color: integration.color }}>
                      {integration.status}
                    </span>
                  </div>
                </div>

                {/* Nome + Descrição */}
                <h3 className="mb-1.5 text-lg font-semibold text-card-foreground">
                  {integration.name}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground mb-4">
                  {integration.description}
                </p>

                {/* Tags de funcionalidades */}
                <div className="flex flex-wrap gap-1.5">
                  {integration.connections.map((conn) => (
                    <span
                      key={conn}
                      className="inline-flex items-center rounded-md px-2 py-0.5 text-[11px] font-medium border transition-colors duration-300"
                      style={{
                        borderColor: `${integration.color}20`,
                        color: `${integration.color}cc`,
                        backgroundColor: `${integration.color}08`,
                      }}
                    >
                      {conn}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}

          {/* AI Integration — full-width card */}
          <article
            className="group relative col-span-1 sm:col-span-2 lg:col-span-3 overflow-hidden rounded-2xl border border-accent/20  p-8 sm:p-10"
            style={{ backgroundColor: "rgba(var(--accent-rgb), 0.04)" }}
          >
            {/* Background decorations */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
              {/* Grid pattern */}
              <div
                className="absolute inset-0 opacity-[0.03]"
                style={{
                  backgroundImage: "linear-gradient(rgba(var(--accent-light-rgb), 0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(var(--accent-light-rgb), 0.5) 1px, transparent 1px)",
                  backgroundSize: "40px 40px",
                }}
              />
              {/* Glow top-left */}
              <div className="absolute -top-24 -left-24 h-[350px] w-[350px] rounded-full bg-accent/10 blur-[120px]" />
              {/* Glow bottom-right */}
              <div className="absolute -bottom-24 -right-24 h-[300px] w-[300px] rounded-full bg-accent-secondary/8 blur-[100px]" />
              {/* Circuit lines */}
              <CircuitLines color={themeColors.accent} />
            </div>

            <div className="relative z-10">
              {/* Header */}
              <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-8">
                <div className="flex items-center gap-4">
                  <div
                    className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-accent/30"
                    style={{ backgroundColor: "rgba(var(--accent-rgb), 0.12)" }}
                  >
                    <BrainCircuit className="h-7 w-7 text-accent-light" />
                  </div>
                  <div>
                    <div className="flex items-center gap-3">
                      <h3 className="text-2xl font-bold text-card-foreground">
                        Inteligência Artificial
                      </h3>
                      <div className="flex items-center gap-1.5 rounded-full px-2.5 py-1" style={{ backgroundColor: "rgba(var(--accent-rgb), 0.12)" }}>
                        <PulseRing color={themeColors.accentLight} />
                        <span className="text-[10px] font-semibold uppercase tracking-wider text-accent-light">
                          Core
                        </span>
                      </div>
                    </div>
                    <p className="mt-1 text-sm text-muted-foreground">
                      IA integrada em todas as camadas do sistema — do atendimento à análise de dados.
                    </p>
                  </div>
                </div>
              </div>

              {/* AI Features Grid */}
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {aiFeatures.map((feature) => (
                  <div
                    key={feature.title}
                    className="group/item relative rounded-xl  border-white/[0.04] p-5 transition-all duration-300 hover:border-accent/20 hover:bg-white/[0.02]"
                  >
                    <div className="mb-3 flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent/10 border border-accent/20 transition-colors duration-300 group-hover/item:bg-accent/15">
                        <feature.icon className="h-4.5 w-4.5 text-accent-light" />
                      </div>
                      <h4 className="text-sm font-semibold text-card-foreground">{feature.title}</h4>
                    </div>
                    <p className="text-[13px] leading-relaxed text-muted-foreground">
                      {feature.description}
                    </p>
                  </div>
                ))}
              </div>

              {/* Bottom accent bar */}
              <div className="mt-8 flex flex-col sm:flex-row items-start sm:items-center gap-4 rounded-xl border border-white/[0.04] p-4 sm:px-6" style={{ backgroundColor: "rgba(var(--accent-rgb), 0.04)" }}>
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-accent-secondary" />
                  <span className="text-sm font-medium text-card-foreground">Powered by LLMs de última geração</span>
                </div>
                <div className="hidden sm:block h-4 w-px bg-white/10" />
                <div className="flex flex-wrap gap-2">
                  {["MCP Tools", "Contexto", "RAG", "Function Calling", "Streaming"].map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center rounded-md border border-accent/20 bg-accent/8 px-2 py-0.5 text-[11px] font-medium text-accent-light/90"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </article>
        </div>

        {/* External integrations logo carousel */}
        <div className="mt-16">
          <p className="mb-6 text-center text-sm font-medium text-muted-foreground">
            Integre também com as plataformas que você já usa
          </p>
          <LogoLoop
            logos={externalPlatforms}
            speed={50}
            direction="left"
            logoHeight={22}
            gap={48}
            pauseOnHover
            fadeOut
            fadeOutColor={themeColors.surfaceDark}
            className="opacity-40 hover:opacity-70 transition-opacity duration-500"
            ariaLabel="Logos de plataformas externas integradas"
          />
        </div>
      </div>
    </section>
  )
}
