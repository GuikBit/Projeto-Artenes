"use client"

import { useState } from "react"
import Image from "next/image"
import {
  Phone,
  MessageSquare,
  Bot,
  Calendar,
  Mail,
  Clock,
  Headphones,
  Zap,
  Plug,
  ArrowRight,
  CheckCircle2,
  type LucideIcon,
} from "lucide-react"
import SpotlightCard from "../SpotlightCard"
import GlareHover from "../GlareHover"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "../ui/dialog"

interface Feature {
  icon: LucideIcon
  title: string
  description: string
  details: string[]
  highlights: string[]
  image: string
  action?: boolean
}

const features: Feature[] = [
  {
    icon: Phone,
    title: "Discador Automático com IA",
    description:
      "Discador automático inteligente que aumenta a produtividade da sua equipe em até 80%. Ligações automatizadas com detecção de secretária eletrônica.",
    details: [
      "Discagem preditiva, progressiva e preview em uma única plataforma",
      "Detecção automática de secretária eletrônica e caixa postal com IA",
      "Distribuição inteligente de chamadas baseada em performance do agente",
      "Dashboard em tempo real com métricas de produtividade e conversão",
      "Gravação automática de chamadas com transcrição por IA",
    ],
    highlights: ["+80% produtividade", "3 modos de discagem", "Transcrição IA"],
    image: "/Agenda_dark.png",
    action: true,
  },
  {
    icon: Headphones,
    title: "Chamadas de Voz com IA",
    description:
      "Agentes de voz com inteligência artificial que conduzem conversas naturais, qualificam leads e agendam reuniões automaticamente.",
    details: [
      "Agentes virtuais com voz natural e compreensão contextual avançada",
      "Qualificação automática de leads durante a conversa",
      "Agendamento de reuniões integrado ao calendário da equipe",
      "Transferência inteligente para atendentes humanos quando necessário",
      "Análise de sentimento em tempo real durante as chamadas",
    ],
    highlights: ["Voz natural", "Qualificação automática", "Sentimento IA"],
    image: "/Agenda_dark.png",
  },
  {
    icon: Zap,
    title: "URA Inteligente",
    description:
      "URA inteligente com reconhecimento de voz e processamento de linguagem natural. Atendimento personalizado 24 horas por dia.",
    details: [
      "Reconhecimento de voz com processamento de linguagem natural (NLP)",
      "Menus dinâmicos que se adaptam ao perfil e histórico do cliente",
      "Atendimento 24/7 sem necessidade de agentes humanos",
      "Integração com CRM para personalização automática do atendimento",
      "Relatórios detalhados de fluxo de chamadas e taxa de resolução",
    ],
    highlights: ["24/7 ativo", "NLP avançado", "Menus dinâmicos"],
    image: "/Agenda_dark.png",
  },
  {
    icon: MessageSquare,
    title: "Atendimento Omnichannel",
    description:
      "Centralize WhatsApp, Telegram, Instagram e Facebook em uma única plataforma. Automação de atendimento em todos os canais.",
    details: [
      "Inbox unificada para WhatsApp, Telegram, Instagram, Facebook e Email",
      "Histórico completo do cliente em todos os canais em uma única tela",
      "Roteamento automático por departamento, assunto ou prioridade",
      "Respostas rápidas e templates personalizáveis por canal",
      "SLA e métricas de atendimento por canal e por agente",
    ],
    highlights: ["5+ canais", "Inbox unificada", "SLA automático"],
    image: "/Agenda_dark.png",
  },
  {
    icon: Bot,
    title: "Chatbot IA WhatsApp",
    description:
      "Chatbot com IA WhatsApp que entende contexto, responde perguntas complexas e converte leads em clientes automaticamente.",
    details: [
      "IA conversacional que entende contexto e intenção do cliente",
      "Fluxos de conversão automatizados para captura e qualificação de leads",
      "Catálogo de produtos e serviços com venda direta pelo WhatsApp",
      "Handoff inteligente para atendente humano com contexto preservado",
      "Análise de conversas com insights sobre dúvidas mais frequentes",
    ],
    highlights: ["IA contextual", "Venda direta", "Handoff inteligente"],
    image: "/Agenda_dark.png",
  },
  {
    icon: Calendar,
    title: "Agendamento Inteligente",
    description:
      "Sistema de agendamento com IA que sugere os melhores horários, envia lembretes e reduz faltas em até 80%.",
    details: [
      "Sugestão automática dos melhores horários baseada em disponibilidade",
      "Lembretes automáticos por WhatsApp, SMS e Email",
      "Confirmação e reagendamento pelo próprio cliente sem intervenção",
      "Sincronização com Google Calendar, Outlook e outros calendários",
      "Redução de até 80% no índice de faltas e no-shows",
    ],
    highlights: ["-80% faltas", "Multi-calendário", "Lembretes auto"],
    image: "/Agenda_dark.png",
  },
  {
    icon: Mail,
    title: "Automação de Email e SMS",
    description:
      "Campanhas automatizadas de email e SMS com segmentação inteligente e análise de comportamento em tempo real.",
    details: [
      "Segmentação avançada por comportamento, perfil e estágio do funil",
      "Sequências automatizadas de nutrição e follow-up",
      "Templates responsivos com editor drag-and-drop",
      "A/B testing automático de assunto, conteúdo e horário de envio",
      "Relatórios de abertura, clique, conversão e ROI por campanha",
    ],
    highlights: ["A/B testing", "Drag-and-drop", "ROI por campanha"],
    image: "/Agenda_dark.png",
  },
  {
    icon: Clock,
    title: "Ponto Digital com IA",
    description:
      "Registro de ponto com reconhecimento facial e geolocalização. Relatórios automáticos e integração com folha de pagamento.",
    details: [
      "Reconhecimento facial com anti-spoofing para segurança máxima",
      "Geolocalização e geofencing para controle de ponto remoto",
      "Relatórios automáticos de horas extras, faltas e banco de horas",
      "Integração direta com sistemas de folha de pagamento",
      "Alertas automáticos de inconsistências e jornadas irregulares",
    ],
    highlights: ["Reconhecimento facial", "Geolocalização", "Folha integrada"],
    image: "/Agenda_dark.png",
  },
  {
    icon: Plug,
    title: "Integrações Poderosas",
    description:
      "Conecte com Google Calendar, Pipedrive, HubSpot, RD Station e muito mais. Sincronize dados em tempo real e automatize fluxos entre plataformas.",
    details: [
      "Integração nativa com Google Calendar, Pipedrive e HubSpot",
      "Conexão com RD Station, Salesforce e outros CRMs do mercado",
      "API aberta e webhooks para integrações customizadas",
      "Sincronização bidirecional de dados em tempo real",
      "Zapier e Make (Integromat) para conectar com +5.000 ferramentas",
    ],
    highlights: ["+5.000 apps", "API aberta", "Sync em tempo real"],
    image: "/Agenda_dark.png",
  },
]

export function Features() {
  const [selectedFeature, setSelectedFeature] = useState<Feature | null>(null)
  return (
    <section id="features" className="py-20 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Tudo que você precisa para &nbsp;
            <span className="bg-gradient-to-r from-accent to-accent-secondary bg-clip-text text-transparent">
            automatizar seu atendimento
            </span>
          </h2>
          
          <p className="mt-4 text-pretty text-lg text-muted-foreground">
            Recursos avançados de automação de atendimento com inteligência artificial 
            para escalar seu negócio.
          </p>
        </div>

        {/* Features Grid */}
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <SpotlightCard key={feature.title} className="relative h-full flex flex-col" spotlightColor="rgba(var(--accent-rgb), 0.2)">
                <GlareHover
                  glareColor="var(--glare-color)"
                  glareOpacity={0.3}
                  glareAngle={-30}
                  glareSize={300}
                  transitionDuration={1500}
                  playOnce={false}
                  borderRadius="16px"
                  className="p-6 flex-1 !grid !items-start"
                >
                  <article
                    className="group relative p-6 transition-all h-60 flex flex-col"
                  >
                    <div className="mb-4 p-3 h-12 w-12 inline-flex items-center justify-center rounded-xl bg-accent/10 text-accent">
                      <feature.icon size={24} />
                    </div>
                    <h3 className="mb-2 text-lg font-semibold text-card-foreground">
                      {feature.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted-foreground flex-1">
                      {feature.description}
                    </p>
                    <button
                      onClick={() => setSelectedFeature(feature)}
                      className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:text-accent/80 transition-colors cursor-pointer"
                    >
                      Ver detalhes
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </button>
                  </article>

                </GlareHover>

            </SpotlightCard>
          ))}
        </div>
      </div>

      {/* Modal de detalhes */}
      <Dialog open={!!selectedFeature} onOpenChange={(open) => !open && setSelectedFeature(null)}>
        <DialogContent className="sm:max-w-6xl p-0 bg-surface-card border-accent/40 overflow-hidden z-100 !rounded-[32px]">
          {selectedFeature && (
            <div className="grid grid-cols-1 md:grid-cols-2 min-h-[480px]">
              {/* Lado esquerdo - Detalhes */}
              <div className="p-8 flex flex-col justify-center">
                <DialogHeader className="mb-6">
                  <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-accent/10 text-accent border border-accent/20 ">
                    <selectedFeature.icon className="h-7 w-7" />
                  </div>
                  <DialogTitle className="text-2xl font-bold text-foreground">
                    {selectedFeature.title}
                  </DialogTitle>
                  <DialogDescription className="text-base leading-relaxed mt-2">
                    {selectedFeature.description}
                  </DialogDescription>
                </DialogHeader>

                {/* Highlights */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {selectedFeature.highlights.map((highlight, i) => (
                    <span
                      key={i}
                      className="inline-flex items-center rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-xs font-medium text-accent"
                    >
                      {highlight}
                    </span>
                  ))}
                </div>

                {/* Lista de detalhes */}
                <div className="space-y-3">
                  {selectedFeature.details.map((detail, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5 text-accent" />
                      <span className="text-sm text-muted-foreground leading-relaxed">{detail}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Lado direito - Imagem com fade */}
              <div className="relative hidden md:block">
                {/* Gradiente de transição esquerda */}
                <div className="absolute inset-0 z-10 pointer-events-none bg-gradient-to-r from-surface-card via-surface-card/50 to-transparent w-1/2" />
                {/* Gradiente de transição superior */}
                <div className="absolute inset-0 z-10 pointer-events-none bg-gradient-to-b from-surface-card via-transparent to-surface-card" />
                <Image
                  src={selectedFeature.image}
                  alt={`Print do sistema - ${selectedFeature.title}`}
                  fill
                  className="object-cover object-left-top"
                  sizes="50vw"
                />
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  )
}
