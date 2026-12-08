import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { SectionHeading } from "./section-heading"
import { faqs } from "@/lib/faq-data"

export function Faq() {
  return (
    <section id="faq" className="scroll-mt-20 bg-surface-dark py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:px-10">
        <div className="lg:col-span-4">
          <SectionHeading title="Perguntas frequentes" description="Não achou sua dúvida? Fale com a gente no formulário logo abaixo." />
        </div>
        <Accordion type="single" collapsible className="lg:col-span-8">
          {faqs.map((f, i) => (
            <AccordionItem key={f.q} value={`q${i}`} className="border-white/[0.08]">
              <AccordionTrigger className="py-5 text-left text-base font-medium text-white hover:no-underline sm:text-lg">{f.q}</AccordionTrigger>
              <AccordionContent className="pb-5 text-[15px] leading-relaxed text-white/60">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
