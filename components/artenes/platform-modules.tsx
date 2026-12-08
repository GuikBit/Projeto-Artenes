"use client"

import { useSyncExternalStore } from "react"
import {
  AudioLines, BarChart3, BookOpen, Bot, Clock, Ear, FileAudio, Gauge, GitBranch, Headphones, ListOrdered, MessagesSquare, Phone,
  PhoneCall, PhoneForwarded, PhoneOutgoing, Rocket, Sparkles, TrendingUp, UserRoundCheck, Workflow,
} from "lucide-react"
import { FaInstagram, FaWhatsapp } from "react-icons/fa"
import type { ComponentType } from "react"

type IconType = ComponentType<{ className?: string }>

export type ModuleId = "telefonia" | "ura" | "discador" | "agente-voz" | "agente-texto" | "omnichannel" | "fluxos" | "gestao"

export type PlatformModule = {
  id: ModuleId
  name: string
  /** Linha curta usada nas listas laterais. */
  short: string
  side: "voz" | "digital"
  Icon: IconType
  description: string
  bullets: string[]
  /** Linha do tempo exibida na janela "ao vivo" do sub-hero. */
  log: string[]
  /** Cartões de exemplo que ladeiam a janela central. */
  examples: [Example, Example]
}

type Example = { Icon: IconType; title: string; detail: string; tone?: "accent" | "success" | "warning" }

export const platformModules: PlatformModule[] = [
  /* ── lado da voz ── */
  {
    id: "telefonia",
    name: "Telefonia em nuvem",
    short: "Ramais, filas de voz e gravação no navegador",
    side: "voz",
    Icon: Phone,
    description:
      "Seus números, ramais e filas de voz funcionando direto no navegador do operador, só com um headset. A ligação entra, passa pelas regras de atendimento e chega ao operador certo com a ficha do cliente aberta.",
    bullets: ["Ramais e filas por equipe", "Softphone no navegador", "Gravação de todas as chamadas", "Transferência e conferência entre equipes"],
    log: ["Ligação recebida de (11) 9••••-4410", "Cliente identificado no CRM", "Encaminhada para a fila Vendas", "Ana atendeu, gravação iniciada"],
    examples: [
      { Icon: Headphones, title: "Ana, operadora", detail: "Em ligação há 02:14", tone: "success" },
      { Icon: FileAudio, title: "Gravação salva", detail: "Disponível no histórico do cliente" },
    ],
  },
  {
    id: "ura",
    name: "URA inteligente",
    short: "Menus de voz e URA reversa que direcionam e confirmam",
    side: "voz",
    Icon: ListOrdered,
    description:
      "Atende antes do operador: identifica o motivo da ligação, consulta dados e direciona para a fila certa. Na URA reversa é a plataforma que liga para o cliente, para confirmar consultas, avisar vencimentos e coletar respostas pelo teclado.",
    bullets: ["Menus com áudio gravado ou voz sintética", "Regras por horário, feriado e fila", "Consulta ao seu sistema antes de transferir", "URA reversa para confirmações e avisos"],
    log: ["“Para segunda via de boleto, digite 2”", "Cliente digitou 2", "Consultou boletos em aberto no sistema", "2ª via enviada por WhatsApp"],
    examples: [
      { Icon: PhoneForwarded, title: "URA reversa", detail: "142 consultas confirmadas hoje", tone: "success" },
      { Icon: Clock, title: "Fora do horário", detail: "Recado gravado e retorno agendado" },
    ],
  },
  {
    id: "discador",
    name: "Discador automático",
    short: "Power e preditivo: só conecta quem atende",
    side: "voz",
    Icon: PhoneOutgoing,
    description:
      "Disca as listas da campanha sozinho e entrega ao operador apenas as ligações atendidas por uma pessoa. No modo power cada operador tem linhas dedicadas; no preditivo o ritmo se ajusta ao tempo médio de conversa e à taxa de atendimento.",
    bullets: ["Modos automático, power e preditivo", "Descarta caixa postal, ocupado e inválidos", "Rediscagem programada por resultado", "Importação de mailing e distribuição por equipe"],
    log: ["Campanha Renovação iniciada: 1.200 contatos", "Caixa postal detectada e descartada", "Cliente atendeu, conectando com Diego", "Resultado registrado: proposta enviada"],
    examples: [
      { Icon: Gauge, title: "Ritmo preditivo", detail: "2,4 chamadas por operador livre", tone: "accent" },
      { Icon: PhoneCall, title: "Diego, operador", detail: "3 linhas discando ao mesmo tempo", tone: "warning" },
    ],
  },
  {
    id: "agente-voz",
    name: "Agente de voz IA",
    short: "Atende e liga por voz, consultando seu sistema",
    side: "voz",
    Icon: AudioLines,
    description:
      "Um agente de IA que conversa por telefone em linguagem natural, com o contexto do seu negócio. Consulta e registra dados no seu sistema durante a ligação, resolve o pedido e, quando o caso pede, transfere para uma pessoa com o resumo pronto.",
    bullets: ["Conversa natural, sem “digite 1”", "Treinado com suas regras, preços e políticas", "Consulta e atualiza CRM, ERP e agenda", "Transferência para humano com resumo"],
    log: ["“Oi, Roberto! Podemos falar da sua parcela?”", "Consultou o contrato: 1 parcela em atraso", "“Consigo dividir em 2x de R$ 199,90.”", "Acordo registrado e boleto enviado"],
    examples: [
      { Icon: Sparkles, title: "Agente de voz", detail: "Em conversa há 01:48", tone: "accent" },
      { Icon: BookOpen, title: "Contexto usado", detail: "Política de descontos e parcelamento" },
    ],
  },
  /* ── lado digital e gestão ── */
  {
    id: "agente-texto",
    name: "Agente de texto IA",
    short: "IA que responde no WhatsApp, Instagram e site",
    side: "digital",
    Icon: Bot,
    description:
      "A mesma inteligência do agente de voz, por escrito. Responde clientes no WhatsApp, Instagram, Messenger, Telegram e webchat a qualquer hora, consulta pedidos e agendas, executa ações e passa para um operador quando a conversa pede.",
    bullets: ["Respostas com o contexto da sua empresa", "Atende 24 horas, inclusive fora do expediente", "Executa ações: agenda, 2ª via, status de pedido", "Transfere para a fila certa com histórico"],
    log: ["Cliente: “Qual o status do meu pedido?”", "Consultou o pedido #48213", "IA: “Saiu para entrega, chega até 18h.”", "Conversa resolvida sem passar pela fila"],
    examples: [
      { Icon: FaWhatsapp, title: "WhatsApp", detail: "312 conversas resolvidas pela IA hoje", tone: "success" },
      { Icon: UserRoundCheck, title: "Transferência", detail: "Lucas recebeu a conversa com resumo" },
    ],
  },
  {
    id: "omnichannel",
    name: "Atendimento omnichannel",
    short: "Todos os canais numa só caixa de entrada",
    side: "digital",
    Icon: MessagesSquare,
    description:
      "WhatsApp, Instagram, Messenger, Telegram, webchat e telefone chegam na mesma tela. O operador vê o histórico completo do cliente em qualquer canal, e a equipe trabalha com filas, etiquetas e respostas rápidas.",
    bullets: ["Seis canais na mesma tela", "Histórico único por cliente", "Filas, etiquetas e respostas rápidas", "Distribuição automática entre operadores"],
    log: ["Nova mensagem no Instagram: Camila", "Distribuída para Lucas, fila Vendas", "Lucas enviou a simulação", "Etiqueta “Proposta enviada” adicionada"],
    examples: [
      { Icon: FaInstagram, title: "Lucas, operador", detail: "Respondendo no Instagram", tone: "accent" },
      { Icon: MessagesSquare, title: "Caixa de entrada", detail: "14 conversas abertas em 5 canais" },
    ],
  },
  {
    id: "fluxos",
    name: "Fluxos sem código",
    short: "Monte URA, bots e filas arrastando blocos",
    side: "digital",
    Icon: Workflow,
    description:
      "Um editor visual de arrastar e soltar para desenhar como cada contato é atendido: menus da URA, bots de pré e pós-atendimento, regras de horário e distribuição para filas. Quem conhece a operação configura sem depender de programador.",
    bullets: ["O mesmo editor para voz e chat", "Blocos de mensagem, menu, condição e fila", "Consultas ao seu sistema dentro do fluxo", "Publicação imediata"],
    log: ["Bloco “Horário de atendimento” adicionado", "Conectado ao menu principal da URA", "Opção 1 ligada à fila Vendas", "Fluxo publicado para telefone e WhatsApp"],
    examples: [
      { Icon: GitBranch, title: "Condição", detail: "Já é cliente? Vai para Relacionamento" },
      { Icon: Rocket, title: "Publicado", detail: "No ar para voz e chat", tone: "success" },
    ],
  },
  {
    id: "gestao",
    name: "Gestão e supervisão",
    short: "Painéis ao vivo e relatórios da operação",
    side: "digital",
    Icon: BarChart3,
    description:
      "O gestor acompanha a operação em tempo real: quem está em ligação, pausas, filas e nível de serviço. Pode ouvir uma ligação e orientar o operador sem o cliente ouvir, e analisar relatórios por fila, operador, canal e campanha.",
    bullets: ["Painel ao vivo de filas e operadores", "Escuta e orientação durante a ligação", "Relatórios de SLA, abandono e conversão", "Exportação e acesso por perfil"],
    log: ["Nível de serviço em 94%", "Fila Cobrança com 6 clientes esperando", "Mariana moveu 2 operadores para Cobrança", "Espera média caiu para 0:28"],
    examples: [
      { Icon: TrendingUp, title: "Nível de serviço", detail: "94% nas últimas 2 horas", tone: "success" },
      { Icon: Ear, title: "Monitoria", detail: "Mariana ouvindo a ligação de Diego" },
    ],
  },
]

/* ── seleção compartilhada entre a órbita do hero e o sub-hero ── */

let selected: ModuleId = "telefonia"
let interacted = false
const listeners = new Set<() => void>()

export function selectModule(id: ModuleId, byUser = true) {
  selected = id
  if (byUser) interacted = true
  listeners.forEach((l) => l())
}

export function userHasInteracted() {
  return interacted
}

export function useSelectedModule() {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb)
      return () => listeners.delete(cb)
    },
    () => selected,
    () => "telefonia" as ModuleId,
  )
}
