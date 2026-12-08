import Link from "next/link"
import { site, whatsappHref } from "@/lib/site"

const columns = [
  {
    title: "Plataforma",
    links: [
      { label: "Telefonia e discador", href: "/#telefonia" },
      { label: "Agente de voz com IA", href: "/#agente-voz" },
      { label: "Atendimento omnichannel", href: "/#omnichannel" },
      { label: "Editor de fluxos", href: "/#flow" },
      { label: "Supervisão e relatórios", href: "/#gestao" },
    ],
  },
  {
    title: "Segmentos",
    links: [
      { label: "Consórcio", href: "/#segmentos" },
      { label: "Clínicas médicas", href: "/#segmentos" },
      { label: "Bancos e financeiras", href: "/#segmentos" },
      { label: "Investimentos", href: "/#segmentos" },
    ],
  },
  {
    title: "Empresa",
    links: [
      { label: "Sobre nós", href: "/sobre" },
      { label: "Planos", href: "/#planos" },
      { label: "Perguntas frequentes", href: "/#faq" },
      { label: "Agendar demonstração", href: "/#demo" },
    ],
  },
]

export function Footer() {
  const wa = whatsappHref()
  return (
    <footer className="border-t border-white/[0.06] bg-surface-footer">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Link href="/" className="text-2xl font-semibold tracking-tight text-white">
              {site.name}
            </Link>
            <p className="mt-4 max-w-[38ch] text-sm leading-relaxed text-white/50">
              Telefonia, discador, URA e atendimento por WhatsApp, redes sociais e webchat em uma só plataforma.
            </p>
            <a
              href={wa}
              {...(wa.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="mt-6 inline-block text-sm font-medium text-accent-light hover:underline"
            >
              Falar com vendas
            </a>
          </div>
          {columns.map((c) => (
            <div key={c.title}>
              <h3 className="text-sm font-semibold text-white">{c.title}</h3>
              <ul className="mt-4 space-y-3">
                {c.links.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className="text-sm text-white/50 transition-colors hover:text-white">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-14 flex flex-col justify-between gap-4 border-t border-white/[0.06] pt-8 text-xs text-white/35 sm:flex-row">
          <p>© {new Date().getFullYear()} {site.name}. Todos os direitos reservados.</p>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-white/70">Privacidade</Link>
            <Link href="#" className="hover:text-white/70">Termos de uso</Link>
            <Link href="#" className="hover:text-white/70">LGPD</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
