/**
 * Dados de marca e contato da landing page.
 * Ajuste pelas variáveis de ambiente (.env.local) sem mexer no código:
 *   NEXT_PUBLIC_SITE_URL=https://seudominio.com.br
 *   NEXT_PUBLIC_WHATSAPP_NUMBER=5511999999999   (só dígitos, com DDI e DDD)
 */
export const site = {
  name: "Artenes",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://artenes.com.br",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "",
  description:
    "Plataforma omnichannel para contact center: agente de voz com IA, discador automático, power e preditivo, URA e URA reversa, WhatsApp, Instagram, Facebook, Telegram e webchat em uma só operação.",
}

/** Link de WhatsApp de vendas. Sem número configurado, leva ao formulário de demonstração. */
export function whatsappHref(message = "Olá! Quero conhecer a Artenes.") {
  if (!site.whatsappNumber) return "#demo"
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`
}
