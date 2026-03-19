"use client"

import { Star, Quote, ArrowRight } from "lucide-react"
import Link from "next/link"
import { Button } from "../ui/button"

interface Testimonial {
  quote: string
  author: string
  role: string
  company: string
  rating: number
}

const testimonials: Testimonial[] = [
  {
    quote:
      "A NexusAI transformou completamente nosso atendimento. Reduzimos o tempo de resposta em 80% e aumentamos as vendas em 150%.",
    author: "Maria Silva",
    role: "Diretora de Operações",
    company: "TechCorp Brasil",
    rating: 5,
  },
  {
    quote:
      "O chatbot com IA WhatsApp é impressionante. Nossos clientes nem percebem que estão falando com uma IA. A qualificação de leads triplicou.",
    author: "João Santos",
    role: "CEO",
    company: "Innovate Solutions",
    rating: 5,
  },
  {
    quote:
      "Implementamos o discador automático e nossa equipe de vendas ficou 3x mais produtiva. O ROI foi percebido já no primeiro mês.",
    author: "Ana Oliveira",
    role: "Gerente Comercial",
    company: "DataFlow Inc",
    rating: 5,
  },
  {
    quote:
      "O atendimento omnichannel centralizou tudo em um só lugar. Nosso time economiza horas por dia sem perder nenhuma conversa.",
    author: "Carlos Mendes",
    role: "Head de Suporte",
    company: "CloudBase",
    rating: 5,
  },
  {
    quote:
      "A URA inteligente reduziu nosso volume de chamadas para agentes humanos em 60%. Os clientes resolvem sozinhos na primeira interação.",
    author: "Fernanda Costa",
    role: "Gerente de CX",
    company: "FinTech Plus",
    rating: 5,
  },
  {
    quote:
      "As integrações com Pipedrive e HubSpot são perfeitas. Nosso funil de vendas ficou 100% automatizado, do lead ao fechamento.",
    author: "Ricardo Lima",
    role: "Diretor de Vendas",
    company: "SalesPro",
    rating: 5,
  },
  {
    quote:
      "O agendamento inteligente eliminou os no-shows. Tivemos 80% menos faltas e a equipe parou de perder tempo com remarcações manuais.",
    author: "Patrícia Rocha",
    role: "Coordenadora Clínica",
    company: "VidaSaúde",
    rating: 5,
  },
  {
    quote:
      "Melhor investimento que fizemos. Em 3 meses, o custo por atendimento caiu pela metade e a satisfação dos clientes subiu 40%.",
    author: "Bruno Ferreira",
    role: "CFO",
    company: "Nexo Digital",
    rating: 5,
  },
]

// Divide em 2 linhas para rolagem em direções opostas
const row1 = testimonials.slice(0, 4)
const row2 = testimonials.slice(4, 8)

function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <article className="group relative flex w-[350px] shrink-0 flex-col rounded-2xl border border-border bg-card/80 backdrop-blur-sm p-6 transition-all duration-300 hover:border-accent/40">
      {/* Glow hover */}
      <div className="absolute -bottom-8 -right-8 w-32 h-32 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none bg-accent/10" />

      <div className="relative z-10 flex flex-col h-full">
        {/* Header: Quote icon + Stars */}
        <div className="flex items-center justify-between mb-4">
          <Quote className="h-8 w-8 text-accent/20" />
          <div className="flex gap-0.5">
            {[...Array(testimonial.rating)].map((_, i) => (
              <Star
                key={i}
                className="h-4 w-4 fill-accent text-accent"
              />
            ))}
          </div>
        </div>

        {/* Quote */}
        <blockquote className="flex-1 text-sm leading-relaxed text-card-foreground mb-6">
          &ldquo;{testimonial.quote}&rdquo;
        </blockquote>

        {/* Author */}
        <div className="border-t border-border pt-4 flex items-center gap-3">
          {/* Avatar placeholder */}
          <div
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white bg-accent"
          >
            {testimonial.author.split(" ").map(n => n[0]).join("")}
          </div>
          <div>
            <div className="text-sm font-semibold text-card-foreground">
              {testimonial.author}
            </div>
            <div className="text-xs text-muted-foreground">
              {testimonial.role}, {testimonial.company}
            </div>
          </div>
        </div>
      </div>
    </article>
  )
}

function InfiniteRow({ items, direction, speed }: { items: Testimonial[]; direction: "left" | "right"; speed: number }) {
  // Duplica 3x para garantir loop contínuo
  const duplicated = [...items, ...items, ...items]
  const animationName = direction === "left" ? "scroll-left" : "scroll-right"

  return (
    <div className="group/row relative overflow-hidden">
      {/* Fade nas bordas */}
      <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-20 z-10 bg-gradient-to-r from-background to-transparent" />
      <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-20 z-10 bg-gradient-to-l from-background to-transparent" />

      <div
        className="flex gap-6 group-hover/row:[animation-play-state:paused]"
        style={{
          animation: `${animationName} ${speed}s linear infinite`,
          width: "max-content",
        }}
      >
        {duplicated.map((testimonial, i) => (
          <TestimonialCard key={`${testimonial.author}-${i}`} testimonial={testimonial} />
        ))}
      </div>
    </div>
  )
}

export function Testimonials() {
  return (
    <section className="py-20 sm:py-32 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center mb-16">
          <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            O que <span className="bg-gradient-to-r from-accent to-accent-secondary bg-clip-text text-transparent">
              nossos clientes
            </span> dizem
          </h2>
          <p className="mt-4 text-pretty text-lg text-muted-foreground">
            Empresas de todos os tamanhos confiam na NexusAI para automatizar seu atendimento.
          </p>
        </div>
      </div>

      {/* Scrolling rows — full width, sem container */}
      <div className="flex flex-col gap-6">
        <InfiniteRow items={row1} direction="left" speed={40} />
        <InfiniteRow items={row2} direction="right" speed={45} />
      </div>

      {/* Card de impacto */}
      <div className="mt-16 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-accent/30 p-10 sm:p-14 text-center">
          {/* Fundo base */}
          <div className="absolute inset-0 bg-surface-dark" />

          {/* Textura de grid */}
          <div
            className="absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage: `
                linear-gradient(rgba(var(--accent-rgb), 0.5) 1px, transparent 1px),
                linear-gradient(90deg, rgba(var(--accent-rgb), 0.5) 1px, transparent 1px)
              `,
              backgroundSize: '40px 40px',
            }}
          />

          {/* Gradiente radial central */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(var(--accent-rgb),0.15)_0%,transparent_70%)]" />

          {/* Glow superior */}
          <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-80 h-40 rounded-full bg-accent/20 blur-[100px] pointer-events-none" />

          {/* Glow inferior roxo */}
          <div className="absolute -bottom-20 left-1/2 -translate-x-1/2 w-60 h-40 rounded-full bg-accent-secondary/15 blur-[100px] pointer-events-none" />

          {/* Linhas diagonais decorativas */}
          <svg className="absolute inset-0 w-full h-full opacity-[0.04] pointer-events-none" preserveAspectRatio="none">
            <line x1="0%" y1="0%" x2="100%" y2="100%" stroke="var(--accent-hex)" strokeWidth="1" />
            <line x1="100%" y1="0%" x2="0%" y2="100%" stroke="var(--accent-secondary)" strokeWidth="1" />
            <line x1="50%" y1="0%" x2="100%" y2="50%" stroke="var(--accent-hex)" strokeWidth="0.5" />
            <line x1="0%" y1="50%" x2="50%" y2="100%" stroke="var(--accent-secondary)" strokeWidth="0.5" />
          </svg>

          {/* Conteúdo */}
          <div className="relative z-10">
            <p className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground leading-snug max-w-3xl mx-auto">
              Venha fazer parte da nossa comunidade.{" "}
            </p>
            <span className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground leading-snug max-w-2xl mx-auto bg-gradient-to-r from-accent to-accent-secondary bg-clip-text text-transparent">
              O seu resultado é a nossa meta.
            </span>
            <p className="mt-4 text-muted-foreground text-sm sm:text-base max-w-lg mx-auto">
              Junte-se a centenas de empresas que já transformaram seu atendimento com inteligência artificial.
            </p>
            <div className="mt-8">
              <Button size="lg" className="px-8" asChild>
                <Link href="#cta">
                  Contratar agora
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* CSS Keyframes */}
      <style jsx>{`
        @keyframes scroll-left {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(calc(-100% / 3));
          }
        }
        @keyframes scroll-right {
          0% {
            transform: translateX(calc(-100% / 3));
          }
          100% {
            transform: translateX(0);
          }
        }
      `}</style>
    </section>
  )
}
