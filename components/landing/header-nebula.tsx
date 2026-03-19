"use client"

import React, { useState, useEffect, useCallback } from "react"
import Link from "next/link"
import { motion, AnimatePresence, useMotionValueEvent, useScroll } from "motion/react"
import { Zap, ArrowRight, X } from "lucide-react"
import ShinyText from "@/components/ShinyText"

/* ─── nav data ─── */
const navLinks = [
  { href: "#features", label: "Recursos" },
  // { href: "#how-it-works", label: "Como Funciona" },
  { href: "#integrations", label: "Integrações" },
  { href: "#pricing", label: "Planos" },
  { href: "/sobre", label: "Sobre nós" },
  // { href: "#faq", label: "FAQ" },
  // { href: "/sobre", label: "Sobre nós" },
]

const solutionLinks = [
  { label: "Discador automático IA", href: "/projects/featured" },
  { label: "Agente de IA", href: "/projects/case-studies" },
  { label: "URA Inteligente", href: "/projects/ura" },
  { label: "Atendimento Omnichannel", href: "/projects/omnichannel" },
  { label: "Automações", href: "/projects/automacoes" },
  { label: "Agendamento Inteligente", href: "/projects/agendamento" },
]

/* ─── component ─── */
export function HeaderNebula({ logo }: { logo?: string }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [solutionsOpen, setSolutionsOpen] = useState(false)
  const { scrollY } = useScroll()

  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 40))

  /* lock body scroll when mobile menu is open */
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : ""
    return () => { document.body.style.overflow = "" }
  }, [mobileOpen])

  const closeMobile = useCallback(() => setMobileOpen(false), [])

  return (
    <>
      {/* ── top bar ── */}
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-x-0 top-0 z-[100]"
      >
        {/* glow line */}
        <div
          className="absolute inset-x-0 -bottom-px h-px opacity-40"
          style={{
            background: scrolled
              ? "linear-gradient(90deg, transparent 0%, var(--accent-hex) 30%, var(--accent-light) 50%, var(--accent-hex) 70%, transparent 100%)"
              : "transparent",
            transition: "background 0.5s ease",
          }}
        />

        <nav
          className="relative transition-all duration-500 ease-out"
          style={{
            backgroundColor: scrolled ? "rgba(var(--surface-dark-rgb), 0.82)" : "rgba(var(--surface-dark-rgb), 0.15)",
            backdropFilter: scrolled ? "blur(20px) saturate(1.4)" : "blur(8px)",
            WebkitBackdropFilter: scrolled ? "blur(20px) saturate(1.4)" : "blur(8px)",
          }}
        >
          <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 sm:px-8 lg:px-10">
            {/* ── logo ── */}
            <Link href="/" className="group relative flex items-center gap-2.5">
              {/* glow behind logo */}
              <div className="absolute -inset-3 rounded-full bg-accent/10 opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-100" />
              {logo ? (
                <img src={logo} alt="Logo" className="relative h-7" />
              ) : (
                <div className="relative flex h-8 w-8 items-center justify-center rounded-lg border border-accent/30 bg-accent/10">
                  <Zap className="h-4 w-4 text-accent-light" />
                </div>
              )}
              <span className="relative text-lg font-semibold tracking-tight text-white/90">
                Artenes
              </span>
            </Link>

            {/* ── desktop nav ── */}
            <div className="hidden items-center gap-1 md:flex">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="group relative rounded-lg px-3.5 py-2 text-[13.5px] font-medium text-white/55 transition-colors duration-300 hover:text-white/95"
                >
                  {link.label}
                  {/* hover underline */}
                  <span className="absolute inset-x-3.5 -bottom-0 h-px origin-left scale-x-0 bg-gradient-to-r from-accent to-accent-light/60 transition-transform duration-300 group-hover:scale-x-100" />
                </Link>
              ))}

              {/* solutions dropdown */}
              <div
                className="relative"
                onMouseEnter={() => setSolutionsOpen(true)}
                onMouseLeave={() => setSolutionsOpen(false)}
              >
                <button
                  className="group relative flex items-center gap-1 rounded-lg px-3.5 py-2 text-[13.5px] font-medium text-white/55 transition-colors duration-300 hover:text-white/95"
                >
                  Soluções
                  <svg
                    className="h-3.5 w-3.5 transition-transform duration-300"
                    style={{ transform: solutionsOpen ? "rotate(180deg)" : "rotate(0)" }}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                  <span className="absolute inset-x-3.5 -bottom-0 h-px origin-left scale-x-0 bg-gradient-to-r from-accent to-accent-light/60 transition-transform duration-300 group-hover:scale-x-100" />
                </button>

                <AnimatePresence>
                  {solutionsOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.96 }}
                      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute left-1/2 top-full z-50 mt-2 w-[280px] -translate-x-1/2 overflow-hidden rounded-xl border border-white/[0.06] p-1.5"
                      style={{
                        backgroundColor: "rgba(var(--surface-dark-rgb), 0.92)",
                        backdropFilter: "blur(24px) saturate(1.5)",
                        boxShadow: "0 20px 60px -12px rgba(var(--accent-rgb), 0.15), 0 0 0 1px rgba(var(--accent-rgb), 0.06)",
                      }}
                    >
                      {solutionLinks.map((sol, i) => (
                        <Link
                          key={sol.href + i}
                          href={sol.href}
                          className="group flex items-center gap-3 rounded-lg px-3.5 py-2.5 text-[13px] text-white/60 transition-all duration-200 hover:bg-white/[0.04] hover:text-white/95"
                        >
                          <span className="flex h-1.5 w-1.5 shrink-0 rounded-full bg-accent/50 transition-all duration-300 group-hover:bg-accent-light group-hover:shadow-[0_0_8px_rgba(var(--accent-light-rgb),0.5)]" />
                          {sol.label}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* ── desktop CTAs ── */}
            <div className="hidden items-center gap-3 md:flex">
              <Link
                href="/login"
                className="rounded-lg px-4 py-2 text-[13.5px] font-medium text-white/60 transition-colors duration-300 hover:text-white/90"
              >
                <ShinyText
                  text="Entrar"
                  speed={3}
                  delay={1}
                  color="#888"
                  shineColor="#ddd"
                  spread={120}
                  direction="left"
                  yoyo
                  pauseOnHover={false}
                  disabled={false}
                />
              </Link>

              <Link
                href="#cta"
                className="group relative overflow-hidden rounded-lg px-5 py-2 text-[13.5px] font-semibold text-white transition-all duration-300"
              >
                {/* animated border */}
                <span
                  className="absolute inset-0 rounded-lg"
                  style={{
                    padding: "1px",
                    background: "linear-gradient(135deg, var(--accent-hex), var(--accent-light), var(--accent-hex))",
                    WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                    WebkitMaskComposite: "xor",
                    maskComposite: "exclude",
                  }}
                />
                {/* bg fill */}
                <span className="absolute inset-[1px] rounded-[7px] bg-accent/20 transition-all duration-300 group-hover:bg-accent/35" />
                {/* glow */}
                <span className="absolute inset-0 rounded-lg opacity-0 transition-opacity duration-500 group-hover:opacity-100" style={{ boxShadow: "0 0 24px rgba(var(--accent-rgb), 0.35)" }} />
                <span className="relative flex items-center gap-1.5">
                  Começar Grátis
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
                </span>
              </Link>
            </div>

            {/* ── mobile hamburger ── */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="relative z-[110] flex h-10 w-10 items-center justify-center rounded-lg md:hidden"
              aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"}
            >
              <div className="flex w-5 flex-col items-end gap-[5px]">
                <motion.span
                  animate={mobileOpen ? { rotate: 45, y: 7, width: 20 } : { rotate: 0, y: 0, width: 20 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="block h-[1.5px] rounded-full bg-white/80"
                  style={{ width: 20 }}
                />
                <motion.span
                  animate={mobileOpen ? { opacity: 0, x: 8 } : { opacity: 1, x: 0 }}
                  transition={{ duration: 0.2 }}
                  className="block h-[1.5px] w-3.5 rounded-full bg-white/80"
                />
                <motion.span
                  animate={mobileOpen ? { rotate: -45, y: -7, width: 20 } : { rotate: 0, y: 0, width: 14 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="block h-[1.5px] rounded-full bg-white/80"
                  style={{ width: 14 }}
                />
              </div>
            </button>
          </div>
        </nav>
      </motion.header>

      {/* ── mobile overlay ── */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[99] flex flex-col overflow-y-auto"
            style={{
              backgroundColor: "rgba(var(--surface-dark-rgb), 0.96)",
              backdropFilter: "blur(32px)",
            }}
          >
            {/* spacer for header */}
            <div className="h-16 shrink-0" />

            {/* nav links */}
            <div className="flex flex-1 flex-col justify-center px-8 py-10">
              <nav className="flex flex-col gap-1">
                {/* solutions section in mobile */}
                <motion.div
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -24 }}
                  transition={{ duration: 0.4, delay: 0.05 + navLinks.length * 0.06, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="border-b border-white/[0.04] py-4">
                    <span className="text-[22px] font-medium tracking-tight text-white/80">Soluções</span>
                    <div className="mt-4 flex flex-col gap-2 pl-2">
                      {solutionLinks.map((sol, j) => (
                        <Link
                          key={sol.href + j}
                          href={sol.href}
                          onClick={closeMobile}
                          className="flex items-center gap-2.5 py-1.5 text-[15px] text-white/45 transition-colors duration-200 hover:text-white/80"
                        >
                          <span className="h-1 w-1 rounded-full bg-accent/60" />
                          {sol.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                </motion.div>

                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: -24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -24 }}
                    transition={{ duration: 0.4, delay: 0.05 + i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <Link
                      href={link.href}
                      onClick={closeMobile}
                      className="group flex items-center justify-between border-b border-white/[0.04] py-4 text-[22px] font-medium tracking-tight text-white/80 transition-colors duration-300 hover:text-white"
                    >
                      {link.label}
                      <ArrowRight className="h-4 w-4 -translate-x-2 text-white/20 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:text-accent-light group-hover:opacity-100" />
                    </Link>
                  </motion.div>
                ))}                
              </nav>

              {/* mobile CTAs */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 16 }}
                transition={{ duration: 0.4, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="mt-10 flex flex-col gap-3"
              >
                <Link
                  href="#cta"
                  onClick={closeMobile}
                  className="group relative flex items-center justify-center gap-2 overflow-hidden rounded-xl px-6 py-3.5 text-[15px] font-semibold text-white"
                >
                  <span
                    className="absolute inset-0 rounded-xl"
                    style={{
                      background: "linear-gradient(135deg, var(--accent-hex), var(--accent-light))",
                    }}
                  />
                  <span className="absolute inset-0 rounded-xl opacity-0 transition-opacity duration-300 group-hover:opacity-100" style={{ boxShadow: "inset 0 0 30px rgba(var(--accent-light-rgb), 0.2)" }} />
                  <span className="relative">Começar Grátis</span>
                  <ArrowRight className="relative h-4 w-4" />
                </Link>

                <Link
                  href="/login"
                  onClick={closeMobile}
                  className="flex items-center justify-center rounded-xl border border-white/[0.08] px-6 py-3.5 text-[15px] font-medium text-white/60 transition-all duration-300 hover:border-white/[0.15] hover:text-white/90"
                >
                  Entrar
                </Link>
              </motion.div>
            </div>

            {/* subtle bottom glow */}
            <div className="pointer-events-none absolute bottom-0 left-1/2 h-[300px] w-[500px] -translate-x-1/2 rounded-full bg-accent/[0.06] blur-[100px]" />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default HeaderNebula
