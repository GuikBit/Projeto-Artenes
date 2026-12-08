import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { FaWhatsapp } from "react-icons/fa"
import { whatsappHref } from "@/lib/site"

export function PrimaryCta({ children = "Agendar demonstração", href = "#demo", className = "" }: { children?: React.ReactNode; href?: string; className?: string }) {
  return (
    <Link
      href={href}
      className={`group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full px-6 py-3 text-[15px] font-semibold text-cta-foreground outline-none transition-shadow duration-300 hover:shadow-[0_0_32px_rgba(var(--accent-rgb),0.55)] focus-visible:ring-2 focus-visible:ring-accent-light focus-visible:ring-offset-2 focus-visible:ring-offset-surface-dark ${className}`}
      style={{ background: "linear-gradient(120deg, var(--cta-from), var(--cta-to))" }}
    >
      <span className="relative">{children}</span>
      <ArrowRight className="relative h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
    </Link>
  )
}

export function WhatsappCta({ label = "Falar no WhatsApp", message, className = "" }: { label?: string; message?: string; className?: string }) {
  const href = whatsappHref(message)
  const external = href.startsWith("http")
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`inline-flex items-center justify-center gap-2 rounded-full border border-white/12 bg-white/[0.03] px-6 py-3 text-[15px] font-medium text-white/85 outline-none transition-colors duration-300 hover:border-[#25D366]/50 hover:bg-[#25D366]/10 hover:text-white focus-visible:ring-2 focus-visible:ring-[#25D366] ${className}`}
    >
      <FaWhatsapp className="h-4 w-4 text-[#25D366]" />
      {label}
    </a>
  )
}
