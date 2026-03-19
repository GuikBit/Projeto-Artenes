import { Features } from "@/components/landing/features"
import { HowItWorks } from "@/components/landing/how-it-works"
import { Benefits } from "@/components/landing/benefits"
import { Integrations } from "@/components/landing/integrations"
import { Testimonials } from "@/components/landing/testimonials"
import { Footer } from "@/components/landing/footer"
import logo from '@/public/icon.svg';
import LaserFlowBoxExample from "@/components/landing/hero2"
import { Pricing } from "@/components/landing/pricing"
import { FAQ2 } from "@/components/landing/faq2"
import { HeaderNebula } from "@/components/landing/header-nebula"
import { ThemeToggle } from "@/components/ThemeToggle"


export default function Home() {
  return (
    <>
      <ThemeToggle />
      <HeaderNebula logo={logo} />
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
