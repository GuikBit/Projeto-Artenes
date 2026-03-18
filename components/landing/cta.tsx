import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export function CTA() {
  return (
    <section id="cta" className="relative overflow-hidden py-20 sm:py-32">
      {/* Background gradient */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute bottom-0 left-1/2 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-accent/20 blur-[120px]" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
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
      </div>
    </section>
  )
}
