"use client"

import { useState, useEffect, useCallback, useRef } from "react"
import Image from "next/image"
import { cn } from "@/lib/utils"
import {
  Link2,
  BrainCircuit,
  BotMessageSquare,
  BarChart3,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react"

interface Step {
  number: string
  title: string
  subtitle: string
  description: string
  icon: LucideIcon
  image: string
}

const STEP_DURATION = 5000

const steps: Step[] = [
  {
    number: "01",
    title: "Conecte seus canais",
    subtitle: "Integração rápida e simples",
    description:
      "Integre WhatsApp, Telegram, Instagram, Facebook e telefonia em poucos cliques. Todas as conversas centralizadas em uma única plataforma.",
    icon: Link2,
    image: "/Agenda_dark.png",
  },
  {
    number: "02",
    title: "Configure a IA",
    subtitle: "Personalize com a sua marca",
    description:
      "Personalize os agentes de IA com o tom de voz da sua marca. Treine com suas informações, processos e base de conhecimento.",
    icon: BrainCircuit,
    image: "/Agenda_dark.png",
  },
  {
    number: "03",
    title: "Automatize o atendimento",
    subtitle: "Deixe a IA trabalhar por você",
    description:
      "A IA atende, qualifica e converte seus leads automaticamente. Chatbots inteligentes que funcionam 24 horas sem intervenção humana.",
    icon: BotMessageSquare,
    image: "/Agenda_dark.png",
  },
  {
    number: "04",
    title: "Acompanhe resultados",
    subtitle: "Métricas em tempo real",
    description:
      "Dashboards com métricas detalhadas de atendimento, conversão e performance. Tome decisões baseadas em dados reais.",
    icon: BarChart3,
    image: "/Agenda_dark.png",
  },
  {
    number: "05",
    title: "Escale com segurança",
    subtitle: "Cresça sem aumentar custos",
    description:
      "Otimize continuamente com insights da IA e escale seu atendimento sem precisar aumentar a equipe. Mais resultados, menos custos.",
    icon: ShieldCheck,
    image: "/Agenda_dark.png",
  },
]

export function HowItWorks() {
  const [activeStep, setActiveStep] = useState(0)
  const [prevStep, setPrevStep] = useState(0)
  const [progress, setProgress] = useState(0)
  const [sliderStyle, setSliderStyle] = useState<{ top: number; height: number }>({ top: 0, height: 0 })
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const progressRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const directionRef = useRef<"up" | "down">("down")
  const stepsContainerRef = useRef<HTMLDivElement>(null)
  const stepRefs = useRef<(HTMLButtonElement | null)[]>([])

  const clearTimers = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current)
    if (progressRef.current) clearInterval(progressRef.current)
  }, [])

  const goToStep = useCallback(
    (index: number) => {
      if (index === activeStep) return
      directionRef.current = index > activeStep ? "down" : "up"
      setPrevStep(activeStep)
      setActiveStep(index)
      setProgress(0)
    },
    [activeStep]
  )

  const startAutoPlay = useCallback(() => {
    clearTimers()
    setProgress(0)

    const progressInterval = 50
    const totalTicks = STEP_DURATION / progressInterval

    let tick = 0
    progressRef.current = setInterval(() => {
      tick++
      setProgress((tick / totalTicks) * 100)
    }, progressInterval)

    timerRef.current = setInterval(() => {
      tick = 0
      directionRef.current = "down"
      setActiveStep((prev) => {
        setPrevStep(prev)
        return (prev + 1) % steps.length
      })
      setProgress(0)
    }, STEP_DURATION)
  }, [clearTimers])

  useEffect(() => {
    startAutoPlay()
    return clearTimers
  }, [startAutoPlay, clearTimers])

  const handleStepClick = (index: number) => {
    goToStep(index)
    startAutoPlay()
  }

  // Calcula posição do slider baseado no botão ativo
  useEffect(() => {
    const container = stepsContainerRef.current
    const activeBtn = stepRefs.current[activeStep]
    if (container && activeBtn) {
      const containerRect = container.getBoundingClientRect()
      const btnRect = activeBtn.getBoundingClientRect()
      setSliderStyle({
        top: btnRect.top - containerRect.top,
        height: btnRect.height,
      })
    }
  }, [activeStep])

  const current = steps[activeStep]
  const direction = directionRef.current

  return (
    <section id="how-it-works" className="border-y border-border bg-secondary/30 py-20 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center mb-16">
          <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">            
            <span className="bg-gradient-to-r from-accent to-accent-secondary bg-clip-text text-transparent">
            Como funciona
            </span>
          </h2>
          <p className="mt-4 text-pretty text-lg text-muted-foreground">
            Em 5 passos simples você automatiza todo o seu atendimento com inteligência artificial.
          </p>
        </div>

        {/* Desktop Layout: 3 colunas */}
        <div className="hidden lg:grid lg:grid-cols-[280px_1fr_280px] gap-10 items-center border-t border-b rounded-3xl p-3">
          {/* Coluna esquerda - Lista de etapas com slider */}
          <div ref={stepsContainerRef} className="relative flex flex-col gap-2">
            {/* Slider deslizante */}
            <div
              className="absolute left-0 right-0 rounded-2xl bg-accent/10 border border-accent/40 pointer-events-none z-0"
              style={{
                top: sliderStyle.top,
                height: sliderStyle.height,
                transition: "top 400ms cubic-bezier(0.4, 0, 0.2, 1), height 300ms cubic-bezier(0.4, 0, 0.2, 1)",
              }}
            />
            {steps.map((step, index) => {
              const isActive = index === activeStep
              const Icon = step.icon
              return (
                <button
                  key={step.number}
                  ref={(el) => { stepRefs.current[index] = el }}
                  onClick={() => handleStepClick(index)}
                  className="group relative z-10 flex items-center gap-4 rounded-2xl px-4 py-4 text-left transition-all duration-300 cursor-pointer hover:bg-white/5"
                >
                  {/* Círculo com ícone */}
                  <div
                    className={cn(
                      "flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-sm font-bold transition-all duration-400",
                      isActive
                        ? "bg-accent text-accent-foreground shadow-[0_0_20px_rgba(var(--accent-rgb),0.4)]"
                        : "bg-white/5 text-muted-foreground group-hover:bg-white/10"
                    )}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  {/* Texto */}
                  <div className="min-w-0">
                    <span
                      className={cn(
                        "block text-sm font-semibold transition-colors duration-300 truncate",
                        isActive ? "text-foreground" : "text-muted-foreground"
                      )}
                    >
                      {step.title}
                    </span>
                    <span
                      className={cn(
                        "block text-xs transition-all duration-300 truncate",
                        isActive
                          ? "text-muted-foreground opacity-100"
                          : "text-muted-foreground/50 opacity-0 group-hover:opacity-70"
                      )}
                    >
                      {step.subtitle}
                    </span>
                  </div>
                </button>
              )
            })}
          </div>

          {/* Coluna central - Imagem com crossfade */}
          <div className="relative aspect-[4/3] shadow-lg shadow-accent-secondary/20 scale-x-105 scale-y-115 rounded-4xl overflow-hidden border border-accent/20 bg-surface-dark">
            {/* Gradientes de transição */}
            <div className="absolute inset-0 z-10 pointer-events-none bg-gradient-to-r from-surface-dark/80 via-transparent to-surface-dark/80" />
            <div className="absolute inset-0 z-10 pointer-events-none bg-gradient-to-b from-surface-dark/60 via-transparent to-surface-dark/80" />
            {/* Crossfade + slide + blur: todas as imagens empilhadas */}
            {steps.map((step, index) => {
              const isActive = index === activeStep
              const isPrev = index === prevStep && index !== activeStep
              const slideY = direction === "down" ? "3%" : "-3%"
              const exitY = direction === "down" ? "-3%" : "3%"
              return (
                <div
                  key={step.number}
                  className="absolute inset-0"
                  style={{
                    opacity: isActive ? 1 : isPrev ? 0 : 0,
                    transform: isActive
                      ? "scale(1) translateY(0)"
                      : isPrev
                        ? `scale(1.05) translateY(${exitY})`
                        : `scale(0.95) translateY(${slideY})`,
                    filter: isActive ? "blur(0px)" : "blur(4px)",
                    transition: "opacity 800ms cubic-bezier(0.4, 0, 0.2, 1), transform 900ms cubic-bezier(0.4, 0, 0.2, 1), filter 800ms cubic-bezier(0.4, 0, 0.2, 1)",
                  }}
                >
                  <Image
                    src={step.image}
                    alt={`Etapa ${step.number} - ${step.title}`}
                    fill
                    className="object-cover object-left-top"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    priority={index === 0}
                  />
                </div>
              )
            })}
            {/* Número grande no canto */}
            <div className="absolute bottom-4 right-6 z-20 overflow-hidden h-20">
              {steps.map((step, index) => (
                <span
                  key={step.number}
                  className="absolute bottom-0 right-0 text-7xl font-black text-white/5 transition-all duration-600 ease-out"
                  style={{
                    opacity: index === activeStep ? 1 : 0,
                    transform: index === activeStep
                      ? "translateY(0)"
                      : index === prevStep
                        ? `translateY(${direction === "down" ? "-100%" : "100%"})`
                        : `translateY(${direction === "down" ? "100%" : "-100%"})`,
                  }}
                >
                  {step.number}
                </span>
              ))}
            </div>
          </div>

          {/* Coluna direita - Texto da etapa com slide */}
          <div className="flex flex-col justify-center overflow-hidden">
            <div className="relative min-h-[180px]">
              {steps.map((step, index) => (
                <div
                  key={step.number}
                  className="absolute inset-0 flex flex-col justify-center transition-all duration-600 ease-out"
                  style={{
                    opacity: index === activeStep ? 1 : 0,
                    transform: index === activeStep
                      ? "translateY(0)"
                      : index === prevStep
                        ? `translateY(${direction === "down" ? "-30px" : "30px"})`
                        : `translateY(${direction === "down" ? "30px" : "-30px"})`,
                    pointerEvents: index === activeStep ? "auto" : "none",
                  }}
                >
                  
                  <span className="text-xs font-semibold uppercase flex items-center gap-3 tracking-widest text-accent mb-2 block">
                    <span className="h-1 w-10 bg-accent rounded-full"></span>
                    Etapa {step.number}
                  </span>
                  <h3 className="text-2xl font-bold text-foreground mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile/Tablet Layout */}
        <div className="lg:hidden">
          {/* Steps circulares horizontais */}
          <div className="flex justify-center gap-3 sm:gap-4 mb-8">
            {steps.map((step, index) => {
              const isActive = index === activeStep
              const Icon = step.icon
              return (
                <button
                  key={step.number}
                  onClick={() => handleStepClick(index)}
                  className={cn(
                    "flex flex-col items-center gap-2 transition-all duration-300 cursor-pointer",
                  )}
                >
                  <div
                    className={cn(
                      "flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-full transition-all duration-300",
                      isActive
                        ? "bg-accent text-accent-foreground shadow-[0_0_24px_rgba(var(--accent-rgb),0.5)] scale-110"
                        : "bg-white/5 text-muted-foreground border border-white/10"
                    )}
                  >
                    <Icon className="h-5 w-5 sm:h-6 sm:w-6" />
                  </div>
                  <span
                    className={cn(
                      "text-[10px] sm:text-xs font-medium transition-colors duration-300 text-center max-w-[60px] sm:max-w-[80px] leading-tight",
                      isActive ? "text-foreground" : "text-muted-foreground/60"
                    )}
                  >
                    {step.title}
                  </span>
                </button>
              )
            })}
          </div>

          {/* Imagem com crossfade + slide + blur */}
          <div className="relative aspect-[16/10] rounded-2xl overflow-hidden border border-accent/20 bg-surface-dark mb-6">
            <div className="absolute inset-0 z-10 pointer-events-none bg-gradient-to-b from-surface-dark/40 via-transparent to-surface-dark/80" />
            {steps.map((step, index) => {
              const isActive = index === activeStep
              const isPrev = index === prevStep && index !== activeStep
              const slideY = direction === "down" ? "3%" : "-3%"
              const exitY = direction === "down" ? "-3%" : "3%"
              return (
                <div
                  key={step.number}
                  className="absolute inset-0"
                  style={{
                    opacity: isActive ? 1 : isPrev ? 0 : 0,
                    transform: isActive
                      ? "scale(1) translateY(0)"
                      : isPrev
                        ? `scale(1.05) translateY(${exitY})`
                        : `scale(0.95) translateY(${slideY})`,
                    filter: isActive ? "blur(0px)" : "blur(4px)",
                    transition: "opacity 800ms cubic-bezier(0.4, 0, 0.2, 1), transform 900ms cubic-bezier(0.4, 0, 0.2, 1), filter 800ms cubic-bezier(0.4, 0, 0.2, 1)",
                  }}
                >
                  <Image
                    src={step.image}
                    alt={`Etapa ${step.number} - ${step.title}`}
                    fill
                    className="object-cover object-left-top"
                    sizes="100vw"
                    priority={index === 0}
                  />
                </div>
              )
            })}
          </div>

          {/* Texto com slide */}
          <div className="relative min-h-[120px] px-4">
            {steps.map((step, index) => (
              <div
                key={step.number}
                className="absolute inset-x-0 text-center transition-all duration-600 ease-out px-4"
                style={{
                  opacity: index === activeStep ? 1 : 0,
                  transform: index === activeStep
                    ? "translateY(0)"
                    : index === prevStep
                      ? `translateY(${direction === "down" ? "-20px" : "20px"})`
                      : `translateY(${direction === "down" ? "20px" : "-20px"})`,
                  pointerEvents: index === activeStep ? "auto" : "none",
                }}
              >
                <span className="text-xs font-semibold uppercase tracking-widest text-accent mb-2 block">
                  Etapa {step.number}
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-foreground mb-2">
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground max-w-md mx-auto">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Timer / Progress bar */}
        <div className="mt-10 flex justify-center">
          <div className="flex items-center gap-2 w-full max-w-xs">
            {steps.map((_, index) => (
              <div
                key={index}
                className="relative h-1 flex-1 rounded-full overflow-hidden bg-white/10 cursor-pointer"
                onClick={() => handleStepClick(index)}
              >
                <div
                  className={cn(
                    "absolute inset-y-0 left-0 rounded-full transition-all",
                    index === activeStep
                      ? "bg-accent"
                      : index < activeStep
                        ? "bg-accent/40 w-full"
                        : "bg-transparent w-0"
                  )}
                  style={
                    index === activeStep
                      ? { width: `${progress}%`, transition: "width 50ms linear" }
                      : undefined
                  }
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
