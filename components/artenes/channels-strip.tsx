"use client"

import LogoLoop from "@/components/LogoLoop"
import { channelOrder, channels } from "./channels"

const items = [...channelOrder, ...channelOrder].map((id, i) => {
  const { Icon, label, color } = channels[id]
  return {
    node: (
      <span key={i} className="flex items-center gap-2.5 text-base font-medium text-white/55">
        <Icon className="h-5 w-5" style={{ color }} />
        {label}
      </span>
    ),
    title: label,
  }
})

export function ChannelsStrip() {
  return (
    <section aria-label="Canais atendidos" className="border-y border-white/[0.06] bg-surface-deep py-7">
      <p className="mb-5 text-center text-sm text-white/40">Todos os canais em uma única caixa de entrada</p>
      <LogoLoop logos={items} speed={60} direction="left" logoHeight={24} gap={56} pauseOnHover fadeOut fadeOutColor="var(--surface-deep)" ariaLabel="Canais de atendimento" />
    </section>
  )
}
