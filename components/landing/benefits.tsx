"use client"

import { useMemo } from "react"
import { TrendingUp, TrendingDown, DollarSign, Users, BarChart3 } from "lucide-react"
import { LaserFlow } from "../LaserFlow"
import { useThemeColors } from "@/hooks/use-theme-colors"

/* Mini SVG sparkline paths — cada benefício tem um gráfico de fundo único */
const sparklines = {
  up1: "M0,40 Q15,38 30,30 T60,22 T90,15 T120,10 T150,5 T180,2",
  up2: "M0,40 Q20,35 40,32 T80,25 T120,18 T160,8 T180,3",
  down1: "M0,10 Q20,12 40,18 T80,25 T120,32 T160,38 T180,42",
  bars: "M10,40 L10,25 M30,40 L30,20 M50,40 L50,28 M70,40 L70,15 M90,40 L90,22 M110,40 L110,10 M130,40 L130,18 M150,40 L150,8 M170,40 L170,12",
}

interface Benefit {
  icon: typeof TrendingUp
  title: string
  description: string
  metric: string
  trend: "up" | "down" | "neutral"
  sparkline: string
  color: string
  glowColor: string
  barData: number[]
}

const benefits: Benefit[] = [
  {
    icon: TrendingUp,
    title: "Aumente suas conversões",
    description:
      "Empresas que usam nossa plataforma reportam aumento médio de 35% em conversões com automação de atendimento inteligente.",
    metric: "+35%",
    trend: "up",
    sparkline: sparklines.up1,
    color: "#22c55e",
    glowColor: "rgba(34, 197, 94, 0.15)",
    barData: [30, 35, 40, 38, 50, 55, 65, 72, 80, 90, 95, 100],
  },
  {
    icon: DollarSign,
    title: "Reduza custos operacionais",
    description:
      "Automatize tarefas repetitivas e reduza custos com atendimento em até 50%, mantendo qualidade excepcional.",
    metric: "-50%",
    trend: "down",
    sparkline: sparklines.down1,
    color: "#ef4444",
    glowColor: "rgba(239, 68, 68, 0.15)",
    barData: [95, 90, 85, 82, 75, 68, 60, 55, 50, 48, 47, 45],
  },
  {
    icon: Users,
    title: "Escale sem limites",
    description:
      "Atenda milhares de clientes simultaneamente sem precisar contratar mais funcionários. Cresça de forma sustentável.",
    metric: "10x",
    trend: "up",
    sparkline: sparklines.up2,
    color: "#22c55e",
    glowColor: "rgba(34, 197, 94, 0.15)",
    barData: [10, 15, 18, 25, 30, 40, 50, 60, 70, 82, 90, 100],
  },
  {
    icon: BarChart3,
    title: "Dados em tempo real",
    description:
      "Dashboards completos com métricas de atendimento, conversão e satisfação para tomar decisões baseadas em dados.",
    metric: "24/7",
    trend: "neutral",
    sparkline: sparklines.bars,
    color: "__THEME_ACCENT__",
    glowColor: "__THEME_ACCENT_GLOW__",
    barData: [60, 75, 45, 90, 55, 80, 70, 95, 50, 85, 65, 88],
  },
]

function MiniBarChart({ data, color, trend }: { data: number[]; color: string; trend: string }) {
  const max = Math.max(...data)
  const barWidth = 100 / data.length
  const isDown = trend === "down"

  return (
    <svg
      viewBox="0 0 200 50"
      className="w-full h-full"
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id={`grad-${color.replace("#", "")}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity={0.6} />
          <stop offset="100%" stopColor={color} stopOpacity={0.05} />
        </linearGradient>
      </defs>
      {data.map((val, i) => {
        const h = (val / max) * 40
        const x = (i * barWidth * 200) / 100 + 2
        const w = (barWidth * 200) / 100 - 4
        const isLast3 = i >= data.length - 3
        return (
          <rect
            key={i}
            x={x}
            y={50 - h}
            width={Math.max(w, 2)}
            height={h}
            rx={2}
            fill={isLast3 ? color : `url(#grad-${color.replace("#", "")})`}
            opacity={isLast3 ? (isDown ? 0.9 : 0.9) : 0.4 + (i / data.length) * 0.3}
          />
        )
      })}
    </svg>
  )
}

function SparklineChart({ path, color }: { path: string; color: string }) {
  return (
    <svg
      viewBox="0 0 180 45"
      className="w-full h-full"
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id={`spark-fill-${color.replace("#", "")}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity={0.2} />
          <stop offset="100%" stopColor={color} stopOpacity={0} />
        </linearGradient>
      </defs>
      {/* Area fill */}
      <path
        d={`${path} L180,45 L0,45 Z`}
        fill={`url(#spark-fill-${color.replace("#", "")})`}
      />
      {/* Line */}
      <path
        d={path}
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Dot no final */}
      <circle
        cx="180"
        cy={path.includes("M0,40") && path.includes("T180,42") ? 42 : path.includes("T180,2") ? 2 : path.includes("T180,3") ? 3 : 12}
        r="3"
        fill={color}
      />
    </svg>
  )
}

export function Benefits() {
  const themeColors = useThemeColors()

  // Replace placeholder accent color with resolved hex (SVGs need real hex for gradient IDs)
  const renderedBenefits = useMemo(() =>
    benefits.map(b =>
      b.color === "__THEME_ACCENT__"
        ? { ...b, color: themeColors.accent, glowColor: `${themeColors.accent}26` }
        : b
    ),
    [themeColors.accent]
  )

  return (
    <section className="py-20 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            <span className="bg-gradient-to-r from-accent to-accent-secondary bg-clip-text text-transparent">
              Resultados comprovados
            </span>
          </h2>
          <p className="mt-4 text-pretty text-lg text-muted-foreground">
            Descubra como a automação de atendimento pode transformar seu negócio.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="mt-16 grid gap-6 sm:grid-cols-2">
          {renderedBenefits.map((benefit) => {
            const TrendIcon = benefit.trend === "down" ? TrendingDown : TrendingUp
            const isDown = benefit.trend === "down"
            const isNeutral = benefit.trend === "neutral"

            return (
              <article
                key={benefit.title}
                className="group relative overflow-hidden rounded-2xl border bg-card p-8 transition-all duration-300"
                style={{
                  borderColor: 'var(--benefit-border)',
                  // @ts-expect-error CSS custom property
                  '--benefit-border': 'var(--color-border)',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.setProperty('--benefit-border', `${benefit.color}60`)
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.setProperty('--benefit-border', 'var(--color-border)')
                }}
              >
                {/* Gráfico de fundo */}
                <div className="absolute bottom-0 right-0 w-[60%] h-[50%] opacity-30 group-hover:opacity-50 transition-opacity duration-500 pointer-events-none">
                  <MiniBarChart data={benefit.barData} color={benefit.color} trend={benefit.trend} />
                </div>

                {/* Sparkline no topo direito */}
                <div className="absolute top-4 right-4 w-24 h-10 opacity-40 group-hover:opacity-70 transition-opacity duration-500 pointer-events-none">
                  <SparklineChart path={benefit.sparkline} color={benefit.color} />
                </div>

                {/* Glow de fundo */}
                <div
                  className="absolute -bottom-10 -right-10 w-40 h-40 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
                  style={{ backgroundColor: benefit.glowColor }}
                />

                {/* Conteúdo */}
                <div className="relative z-10 flex gap-6">
                  <div className="shrink-0">
                    <div
                      className="flex h-14 w-14 items-center justify-center rounded-xl border transition-all duration-300"
                      style={{
                        backgroundColor: `${benefit.color}15`,
                        borderColor: `${benefit.color}30`,
                        color: benefit.color,
                      }}
                    >
                      <benefit.icon className="h-7 w-7" />
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    {/* Métrica + Trend */}
                    <div className="flex items-center gap-2 mb-1">
                      <span
                        className="text-3xl font-bold"
                        style={{ color: benefit.color }}
                      >
                        {benefit.metric}
                      </span>
                      {!isNeutral && (
                        <div
                          className="flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium"
                          style={{
                            backgroundColor: `${benefit.color}15`,
                            color: benefit.color,
                          }}
                        >
                          <TrendIcon className="h-3 w-3" />
                          {isDown ? "custos" : "crescimento"}
                        </div>
                      )}
                      {isNeutral && (
                        <div className="flex items-center gap-1 rounded-full bg-accent/10 px-2 py-0.5 text-xs font-medium text-accent">
                          <BarChart3 className="h-3 w-3" />
                          monitoramento
                        </div>
                      )}
                    </div>
                    <h3 className="mb-2 text-xl font-semibold text-card-foreground">
                      {benefit.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
