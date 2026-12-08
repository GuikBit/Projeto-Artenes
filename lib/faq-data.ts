/* Respostas genéricas: confirme cada uma com o time de produto antes de publicar. */
export const faqs = [
  {
    q: "Preciso trocar meus números de telefone?",
    a: "Não necessariamente. Na implantação avaliamos seus números e sua operadora atual para definir se eles continuam como estão ou se é melhor contratar novas linhas.",
  },
  {
    q: "Meus agentes precisam de aparelho telefônico?",
    a: "Não. O atendimento de voz é feito no computador com um headset. Se a operação já usa ramais físicos, também dá para mantê-los.",
  },
  {
    q: "Qual a diferença entre discador power e preditivo?",
    a: "No power, cada agente tem um número fixo de linhas discando ao mesmo tempo. No preditivo, a plataforma calcula quantas chamadas disparar com base no tempo médio de conversa e na taxa de atendimento. O preditivo rende mais em listas grandes, e o power dá mais controle em listas menores.",
  },
  {
    q: "Posso usar o WhatsApp que a empresa já tem?",
    a: "Sim. O número da empresa é conectado à plataforma e passa a ser atendido por toda a equipe, com filas e histórico. Na implantação orientamos a migração para a API oficial quando ela for necessária.",
  },
  {
    q: "Como funciona o agente de voz com IA?",
    a: "Ele atende ou faz ligações conversando em linguagem natural. Durante a chamada, consulta e atualiza informações no seu sistema, como contratos, agenda ou pedidos, e segue as regras que você definir. Quando o caso precisa de uma pessoa, transfere para a fila certa com o resumo da conversa.",
  },
  {
    q: "Como o agente de voz aprende sobre a minha empresa?",
    a: "Na implantação reunimos o contexto do seu negócio, como políticas, preços, roteiros e perguntas frequentes, e conectamos o agente aos sistemas que ele precisa consultar. Você define o que ele pode resolver sozinho e quando deve transferir.",
  },
  {
    q: "Quem configura a URA e os bots?",
    a: "Sua equipe, pelo editor visual de arrastar e soltar. Na implantação nosso time monta os primeiros fluxos com você e treina quem vai manter.",
  },
  {
    q: "A plataforma se integra ao meu CRM ou sistema?",
    a: "Sim, por API e webhooks. Bots e URA podem consultar dados do cliente antes de transferir, e cada atendimento pode ser registrado no seu sistema.",
  },
  {
    q: "Como funciona a implantação?",
    a: "Começa com um diagnóstico da sua operação. Depois configuramos números, canais e filas, treinamos a equipe e acompanhamos os primeiros dias de operação.",
  },
  {
    q: "Os dados ficam protegidos?",
    a: "Cada usuário tem um perfil de acesso, e as gravações e conversas ficam restritas a quem tem permissão. A plataforma foi pensada para operações que precisam seguir a LGPD.",
  },
]

