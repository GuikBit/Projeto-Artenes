export function StructuredData() {
  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'NexusAI',
    url: 'https://nexusai.com.br',
    logo: 'https://nexusai.com.br/icon.svg',
    description: 'Plataforma líder em automação de atendimento com inteligência artificial.',
    sameAs: [],
  }

  const softwareSchema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'NexusAI',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    description: 'Discador automático com IA, URA inteligente, atendimento omnichannel e chatbot com IA WhatsApp.',
    offers: [
      {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'BRL',
        name: 'Gratuito',
      },
      {
        '@type': 'Offer',
        price: '129',
        priceCurrency: 'BRL',
        name: 'Plus',
      },
      {
        '@type': 'Offer',
        price: '279',
        priceCurrency: 'BRL',
        name: 'Equipe',
      },
    ],
  }

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'Como faço para contratar o serviço?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Você pode contratar nosso serviço diretamente pelo site, escolhendo o plano que melhor se adapta às suas necessidades. Após a contratação, você receberá um email de confirmação com as instruções de acesso.',
        },
      },
      {
        '@type': 'Question',
        name: 'Quais formas de pagamento são aceitas?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Aceitamos cartões de crédito (Visa, Mastercard, Elo), PIX e boleto bancário. Para planos anuais, oferecemos parcelamento em até 12x sem juros.',
        },
      },
      {
        '@type': 'Question',
        name: 'Qual o prazo de ativação do serviço?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'A ativação é imediata para pagamentos via cartão de crédito ou PIX. Para boletos, a ativação ocorre em até 2 dias úteis após a compensação.',
        },
      },
      {
        '@type': 'Question',
        name: 'Como cancelo minha assinatura?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Você pode cancelar a qualquer momento nas configurações da conta. O acesso permanece ativo até o final do período já pago, sem cobranças adicionais.',
        },
      },
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </>
  )
}
