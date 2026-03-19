"use client"

import { useState } from "react"
import { Plus, Minus, ArrowRight } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "../ui/button"
import Link from "next/link"

interface FAQItem {
  question: string
  answer: string
}

interface FAQCategory {
  id: string
  label: string
  items: FAQItem[]
}

const faqCategories: FAQCategory[] = [
  {
    id: "pedidos",
    label: "Pedidos",
    items: [
      {
        question: "Como faço para contratar o serviço?",
        answer: "Você pode contratar nosso serviço diretamente pelo site, escolhendo o plano que melhor se adapta às suas necessidades. Após a contratação, você receberá um email de confirmação com as instruções de acesso.",
      },
      {
        question: "Posso modificar meu plano depois?",
        answer: "Sim! Você pode fazer upgrade ou downgrade do seu plano a qualquer momento através das configurações da sua conta. As mudanças serão aplicadas no próximo ciclo de cobrança.",
      },
      {
        question: "Quais formas de pagamento são aceitas?",
        answer: "Aceitamos cartões de crédito (Visa, Mastercard, Elo), PIX e boleto bancário. Para planos anuais, oferecemos parcelamento em até 12x sem juros.",
      },
    ],
  },
  {
    id: "entrega",
    label: "Entrega",
    items: [
      {
        question: "Qual o prazo de ativação do serviço?",
        answer: "A ativação é imediata para pagamentos via cartão de crédito ou PIX. Para boletos, a ativação ocorre em até 2 dias úteis após a compensação.",
      },
      {
        question: "Recebo alguma confirmação?",
        answer: "Sim, você receberá um email de confirmação com todas as informações de acesso e um guia de primeiros passos para começar a usar o serviço.",
      },
      {
        question: "Como acesso minha conta?",
        answer: "Após a confirmação do pagamento, você pode acessar sua conta através do nosso site usando o email e senha cadastrados durante a compra.",
      },
    ],
  },
  {
    id: "suporte",
    label: "Suporte",
    items: [
      {
        question: "Como entro em contato com o suporte?",
        answer: "Nosso suporte está disponível 24/7 através do chat no site, email ou telefone. Clientes Plus têm acesso a suporte prioritário com tempo de resposta garantido.",
      },
      {
        question: "Vocês oferecem treinamento?",
        answer: "Sim! Oferecemos tutoriais em vídeo, documentação completa e webinars semanais gratuitos. Clientes Plus também têm acesso a sessões de onboarding personalizadas.",
      },
      {
        question: "Posso solicitar funcionalidades novas?",
        answer: "Claro! Temos um portal de sugestões onde você pode votar em funcionalidades existentes ou propor novas. Priorizamos as mais votadas no nosso roadmap.",
      },
    ],
  },
  {
    id: "conta",
    label: "Conta",
    items: [
      {
        question: "Como cancelo minha assinatura?",
        answer: "Você pode cancelar a qualquer momento nas configurações da conta. O acesso permanece ativo até o final do período já pago, sem cobranças adicionais.",
      },
      {
        question: "Posso pausar minha assinatura?",
        answer: "Sim, oferecemos a opção de pausar por até 3 meses. Durante a pausa, seus dados ficam salvos e você não será cobrado.",
      },
      {
        question: "Como altero meus dados cadastrais?",
        answer: "Acesse as configurações da sua conta para atualizar email, senha, dados de cobrança e preferências de notificação.",
      },
    ],
  },
]

export function FAQ2() {
  const [activeCategory, setActiveCategory] = useState(faqCategories[0].id)
  const [displayedCategory, setDisplayedCategory] = useState(faqCategories[0].id)
  const [openItem, setOpenItem] = useState<string | null>(null)
  const [phase, setPhase] = useState<"visible" | "fading-out" | "fading-in">("visible")

  const currentCategory = faqCategories.find((cat) => cat.id === displayedCategory)

  const switchCategory = (id: string) => {
    if (id === activeCategory || phase !== "visible") return
    setActiveCategory(id)
    setOpenItem(null)
    setPhase("fading-out")

    // Espera o fade-out completar, troca conteúdo, depois fade-in
    setTimeout(() => {
      setDisplayedCategory(id)
      setPhase("fading-in")
      // Espera o fade-in completar
      setTimeout(() => setPhase("visible"), 350)
    }, 250)
  }

  const toggleItem = (question: string) => {
    setOpenItem(openItem === question ? null : question)
  }

  return (
    <>
        <section id="faq" className="py-20 sm:py-32 flex flex-col items-center justify-center relative">
            <div className="border-l border-r rounded-4xl overflow-hidden max-w-7xl w-full">
                {/* Header */}
                <div className="relative overflow-hidden px-4 py-16 sm:px-6 sm:py-24 lg:px-8 bg-surface-dark">
                    {/* Textura grid de fundo */}
                    <div
                    className="absolute inset-0 opacity-[0.05]"
                    style={{
                        backgroundImage: `
                        linear-gradient(rgba(var(--accent-rgb), 0.5) 1px, transparent 1px),
                        linear-gradient(90deg, rgba(var(--accent-rgb), 0.5) 1px, transparent 1px)
                        `,
                        backgroundSize: '60px 60px',
                    }}
                    />
                    {/* Glow central */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] rounded-full bg-accent/10 blur-[120px] pointer-events-none" />

                    <div className="relative z-10 mx-auto max-w-5xl">
                    <div className="mx-auto max-w-2xl text-center">
                        <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl">
                        Dúvidas sobre nosso{" "}
                        <span className="bg-gradient-to-r from-accent to-accent-secondary bg-clip-text text-transparent">
                            serviço?
                        </span>
                        </h2>
                        <p className="mt-4 text-pretty text-lg text-muted-foreground">
                        Encontre respostas rápidas para as perguntas mais comuns sobre nossa plataforma.
                        </p>
                    </div>

                    {/* Category Tabs */}
                    <div className="mt-10 flex flex-wrap justify-center gap-3">
                        {faqCategories.map((category) => (
                        <button
                            key={category.id}
                            onClick={() => switchCategory(category.id)}
                            className={cn(
                            "rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-300 cursor-pointer",
                            activeCategory === category.id
                                ? "bg-accent text-accent-foreground shadow-[0_0_20px_rgba(var(--accent-rgb),0.3)]"
                                : "border border-accent/30 bg-white/5 text-muted-foreground hover:bg-white/10 hover:text-foreground"
                            )}
                        >
                            {category.label}
                        </button>
                        ))}
                    </div>
                    </div>
                </div>

                {/* FAQ Content */}
                
<div className="px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
                    <div className="mx-auto max-w-5xl">
                    <div className="grid gap-8 lg:grid-cols-[200px_1fr] lg:gap-16">
                        {/* Category Title */}
                        <div>
                        <h3
                            className={cn(
                            "text-2xl font-bold text-foreground sm:text-3xl transition-all ease-out",
                            phase === "fading-out" && "opacity-0 -translate-y-2 duration-250",
                            phase === "fading-in" && "opacity-100 translate-y-0 duration-350",
                            phase === "visible" && "opacity-100 translate-y-0 duration-350"
                            )}
                        >
                            {currentCategory?.label}
                        </h3>
                        </div>

                        {/* Accordion Items */}
                        <div
                        className={cn(
                            "space-y-3 transition-all ease-out",
                            phase === "fading-out" && "opacity-0 translate-y-3 duration-250",
                            phase === "fading-in" && "opacity-100 translate-y-0 duration-350",
                            phase === "visible" && "opacity-100 translate-y-0 duration-350"
                        )}
                        >
                        {currentCategory?.items.map((item) => {
                            const isOpen = openItem === item.question
                            return (
                            <div
                                key={item.question}
                                className={cn(
                                "rounded-xl border transition-all duration-300",
                                isOpen
                                    ? "border-accent/40 bg-accent/5"
                                    : "border-border bg-transparent hover:border-accent/20"
                                )}
                            >
                                <button
                                onClick={() => toggleItem(item.question)}
                                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer"
                                >
                                <span className={cn(
                                    "text-sm font-medium sm:text-base transition-colors duration-300",
                                    isOpen ? "text-accent" : "text-foreground"
                                )}>
                                    {item.question}
                                </span>
                                <div className={cn(
                                    "flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-all duration-300",
                                    isOpen ? "bg-accent/15 text-accent" : "bg-white/5 text-muted-foreground"
                                )}>
                                    <Plus className={cn(
                                    "h-4 w-4 transition-transform duration-300",
                                    isOpen && "rotate-45"
                                    )} />
                                </div>
                                </button>

                                <div
                                className={cn(
                                    "grid transition-all duration-400 ease-[cubic-bezier(0.4,0,0.2,1)]",
                                    isOpen
                                    ? "grid-rows-[1fr] opacity-100"
                                    : "grid-rows-[0fr] opacity-0"
                                )}
                                >
                                <div className="overflow-hidden">
                                    <p className={cn(
                                    "px-5 pb-5 text-sm text-muted-foreground leading-relaxed transition-all duration-400 ease-out",
                                    isOpen ? "translate-y-0" : "-translate-y-2"
                                    )}>
                                    {item.answer}
                                    </p>
                                </div>
                                </div>
                            </div>
                            )
                        })}
                        </div>
                    </div>
                    </div>
                </div>
            </div>
            {/* <div className="pointer-events-none absolute inset-0 -z-10">
                <div className="absolute bottom-0 left-1/2 h-[500px] w-[500px] max-w-[80%] -translate-x-1/2 rounded-full bg-accent/20 blur-[120px]" />
            </div> */}
            {/* <div id="cta" className="rounded-4xl overflow-hidden max-w-6xl w-full">
                <div className="mx-auto max-w-2xl text-center">
                <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
                    Pronto para transformar seu atendimento?
                </h2>
                <p className="mt-6 text-pretty text-lg text-muted-foreground">
                    Comece hoje mesmo e veja resultados em poucos dias. 
                    Teste grátis por 14 dias, sem compromisso.
                </p>

                <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
                    <Button size="lg" className="w-full sm:w-auto" asChild>
                    <Link href="#demo">
                        Começar Teste Grátis
                        <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                    </Button>
                    <Button variant="outline" size="lg" className="w-full sm:w-auto" asChild>
                    <Link href="#demo">Falar com Especialista</Link>
                    </Button>
                </div>

                <p className="mt-6 text-sm text-muted-foreground">
                    Não é necessário cartão de crédito • Configuração em minutos
                </p>
                </div>
            </div> */}
        </section>
        
    </>
  )
}
