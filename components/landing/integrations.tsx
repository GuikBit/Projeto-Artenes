"use client"

import { MessageCircle, Send, Instagram, Facebook, Phone, Mail, type LucideIcon } from "lucide-react"
import { LaserFlow } from "../LaserFlow"
import Radar from "../Radar"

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
  return (
    <section id="integrations" className="relative py-20 sm:py-32 overflow-hidden bg-surface-dark">
      {/* LaserFlow background */}
      <div className="absolute inset-0 z-0 opacity-20">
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
          color="#365bd1"
          backgroundColor="#060010"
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
          {integrations.map((integration) => (
            <article
              key={integration.name}
              className="group relative overflow-hidden rounded-2xl border bg-card/80 backdrop-blur-sm p-6 transition-all duration-300"
              style={{
                borderColor: 'var(--int-border)',
                // @ts-expect-error CSS custom property
                '--int-border': 'var(--color-border)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.setProperty('--int-border', `${integration.color}50`)
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.setProperty('--int-border', 'var(--color-border)')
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
        </div>
      </div>
    </section>
  )
}
