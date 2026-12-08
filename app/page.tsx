import logo from "@/public/icon.svg"
import { HeaderNebula } from "@/components/landing/header-nebula"
import { MotionProvider } from "@/components/artenes/motion-provider"
import { Hero } from "@/components/artenes/hero"
import { PlatformExplorer } from "@/components/artenes/platform-explorer"
import { ChannelsStrip } from "@/components/artenes/channels-strip"
import { Telephony } from "@/components/artenes/telephony"
import { VoiceAgent } from "@/components/artenes/voice-agent"
import { Omnichannel } from "@/components/artenes/omnichannel"
import { FlowBuilder } from "@/components/artenes/flow-builder"
import { Segments } from "@/components/artenes/segments"
import { Management } from "@/components/artenes/management"
import { Pricing } from "@/components/artenes/pricing"
import { Faq } from "@/components/artenes/faq"
import { DemoCta } from "@/components/artenes/demo-cta"
import { Footer } from "@/components/artenes/footer"

export default function Home() {
  return (
    <MotionProvider>
      <HeaderNebula logo={logo.src} />
      <main className="bg-surface-dark">
        <Hero />
        <PlatformExplorer />
        <ChannelsStrip />
        <Telephony />
        <VoiceAgent />
        <Omnichannel />
        <FlowBuilder />
        <Segments />
        <Management />
        <Pricing />
        <Faq />
        <DemoCta />
      </main>
      <Footer />
    </MotionProvider>
  )
}
