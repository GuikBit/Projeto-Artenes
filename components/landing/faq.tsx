"use client"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const faqs = [
  {
    question: "O que é um discador automático com IA?",
    answer:
      "Um discador automático com IA é um sistema que realiza ligações automaticamente para uma lista de contatos, utilizando inteligência artificial para detectar secretárias eletrônicas, otimizar horários de ligação e priorizar leads com maior probabilidade de conversão. Nossa solução aumenta a produtividade da equipe de vendas em até 300%.",
  },
  {
    question: "Como funciona a URA inteligente?",
    answer:
      "Nossa URA inteligente utiliza processamento de linguagem natural (NLP) para entender o que o cliente está dizendo, sem precisar de menus numéricos. O sistema identifica a intenção do cliente e direciona para o atendimento correto ou resolve a solicitação automaticamente, oferecendo atendimento 24 horas por dia.",
  },
  {
    question: "O chatbot com IA WhatsApp entende português?",
    answer:
      "Sim! Nosso chatbot com IA WhatsApp foi treinado especificamente para o português brasileiro, entendendo gírias, regionalismos e variações de escrita. Ele consegue manter conversas naturais, responder perguntas complexas e até mesmo fechar vendas automaticamente.",
  },
  {
    question: "Quanto tempo leva para implementar a plataforma?",
    answer:
      "A implementação básica pode ser feita em menos de 24 horas. Integrações mais complexas com sistemas legados podem levar de 1 a 2 semanas. Nossa equipe de sucesso do cliente acompanha todo o processo de configuração e treinamento.",
  },
  {
    question: "Posso testar antes de contratar?",
    answer:
      "Sim! Oferecemos um período de teste gratuito de 14 dias com acesso completo a todas as funcionalidades. Não é necessário cartão de crédito para começar. Você também pode agendar uma demonstração personalizada com nossa equipe.",
  },
  {
    question: "A plataforma é segura e está em conformidade com a LGPD?",
    answer:
      "Absolutamente. Nossa plataforma utiliza criptografia de ponta a ponta, está hospedada em servidores certificados e está em total conformidade com a LGPD. Oferecemos controles granulares de acesso e auditoria completa de todas as ações.",
  },
]

export function FAQ() {
  return (
    <section id="faq" className="border-t border-border bg-[#020202] py-20 sm:py-32">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center">
          <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Perguntas frequentes
          </h2>
          <p className="mt-4 text-pretty text-lg text-muted-foreground">
            Tire suas dúvidas sobre nossa plataforma de automação de atendimento com IA.
          </p>
        </div>

        {/* FAQ Accordion */}
        <Accordion type="single" collapsible className="mt-12">
          {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`}>
              <AccordionTrigger className="text-left text-foreground">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>

      {/* JSON-LD Structured Data for FAQ */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((faq) => ({
              "@type": "Question",
              name: faq.question,
              acceptedAnswer: {
                "@type": "Answer",
                text: faq.answer,
              },
            })),
          }),
        }}
      />
    </section>
  )
}
