import { Header } from "@/components/landing/header"
import { Hero } from "@/components/landing/hero"
import { SocialProof } from "@/components/landing/social-proof"
import { Features } from "@/components/landing/features"
import { HowItWorks } from "@/components/landing/how-it-works"
import { Benefits } from "@/components/landing/benefits"
import { Integrations } from "@/components/landing/integrations"
import { Testimonials } from "@/components/landing/testimonials"
import { FAQ } from "@/components/landing/faq"
import { CTA } from "@/components/landing/cta"
import { Footer } from "@/components/landing/footer"
import CardNav, { CardNavItem } from "@/components/CardNav"
import logo from '@/public/icon.svg';
import LaserFlowBoxExample from "@/components/landing/hero2"
import { Pricing } from "@/components/landing/pricing"
import { FAQ2 } from "@/components/landing/faq2"


export default function Home() {

  const items: CardNavItem[] = [
    {
      label: "Sobre",
      // bgColor: "linear-gradient(to bottom, #1e254d, #1c1f3c, #19192c, #14131c, #0b0b0b);",
      bgColor: "#1a1a1a",
      textColor: "#fff",
      links: [
        { label: "Quem somos nós", ariaLabel: "About Company", href: "/company" },
        { label: "Contatos", ariaLabel: "About Careers", href: "/careers" }
      ]
    },
    {
      label: "Nossas Soluções", 
      // bgColor: "linear-gradient(to bottom, #2b3a7d, #282e5e, #222341, #191826, #0b0b0b);",
      bgColor: "#1a1a1a",
      textColor: "#fff",
      links: [
        { label: "Discador automático IA", ariaLabel: "Featured Projects", href: "/projects/featured" },
        { label: "Agente de IA", ariaLabel: "Project Case Studies", href: "/projects/case-studies" },
        { label: "URA Inteligente", ariaLabel: "Project Case Studies", href: "/projects/case-studies" },
        { label: "Atendimento Omnichannel", ariaLabel: "Project Case Studies", href: "/projects/case-studies" },
        { label: "Automações", ariaLabel: "Project Case Studies", href: "/projects/case-studies" },
        { label: "Agendamento Inteligente", ariaLabel: "Project Case Studies", href: "/projects/case-studies" }
      ]
    },
    {
      label: "Contact",
      // bgColor: "linear-gradient(to bottom, #30419d, #2c3375, #252650, #1b1a2d, #0b0b0b);", 
      bgColor: "#1a1a1a",
      textColor: "#fff",
      links: [
        { label: "Email", ariaLabel: "Email us", href: "/contact/email" },
        { label: "Twitter", ariaLabel: "Twitter", href: "/contact/twitter" },
        { label: "LinkedIn", ariaLabel: "LinkedIn", href: "/contact/linkedin" }
      ]
    },
    // {
    //   label: "Contact",
    //   bgColor: "#30419d", 
    //   textColor: "#fff",
    //   links: [
    //     { label: "Email", ariaLabel: "Email us", href: "/contact/email" },
    //     { label: "Twitter", ariaLabel: "Twitter", href: "/contact/twitter" },
    //     { label: "LinkedIn", ariaLabel: "LinkedIn", href: "/contact/linkedin" }
    //   ]
    // }
  ];


  return (
    <>
      {/* <Header /> */}
      <CardNav
        logo={logo}
        logoAlt="Company Logo"
        items={items}
        baseColor="#0b0b0b"
        menuColor="#365bd1"
        buttonBgColor="#434343"
        buttonTextColor="#fff"
        ease="power3.out"
      />
      <main>
        {/* <Hero /> */}
        <LaserFlowBoxExample />
        {/* <SocialProof /> */}
        <Features />
        <HowItWorks />
        <Benefits />
        <Integrations />
        <Testimonials />
        <Pricing />
        <FAQ2 />
        {/* <CTA /> */}
      </main>
      <Footer />
    </>
  )
}
