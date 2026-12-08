"use client"

import { AnimatePresence, motion } from "motion/react"
import { useState } from "react"
import { useForm, type SubmitHandler } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { CalendarCheck, CheckCircle2, Loader2 } from "lucide-react"
import dynamic from "next/dynamic"
import { demoSchema, interestOptions, segmentOptions, teamOptions, type DemoInput } from "@/lib/demo-schema"
import { WhatsappCta } from "./cta-buttons"
import BlurText from "@/components/BlurText"
import { useThemeColors } from "@/hooks/use-theme-colors"

const Radar = dynamic(() => import("@/components/Radar"), { ssr: false })

const field =
  "w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-[15px] text-white placeholder:text-white/30 outline-none transition-colors focus:border-accent-light/60 focus:bg-white/[0.06] focus-visible:ring-2 focus-visible:ring-accent-light/40 aria-[invalid=true]:border-red-400/60"

function Field({ label, error, children, htmlFor }: { label: string; error?: string; children: React.ReactNode; htmlFor: string }) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-1.5 block text-sm text-white/70">
        {label}
      </label>
      {children}
      {error && <p className="mt-1.5 text-xs text-red-300">{error}</p>}
    </div>
  )
}

export function DemoCta() {
  const theme = useThemeColors()
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle")
  const [serverMessage, setServerMessage] = useState("")
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<DemoInput>({ resolver: zodResolver(demoSchema), defaultValues: { interests: [] } })

  const interests = watch("interests") ?? []
  const toggleInterest = (i: (typeof interestOptions)[number]) =>
    setValue("interests", interests.includes(i) ? interests.filter((x) => x !== i) : [...interests, i])

  const onSubmit: SubmitHandler<DemoInput> = async (data) => {
    setStatus("sending")
    try {
      const res = await fetch("/api/demo", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) })
      const json = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(json.message)
      setStatus("sent")
    } catch (e) {
      setServerMessage(e instanceof Error && e.message ? e.message : "Não foi possível enviar agora. Tente de novo ou chame no WhatsApp.")
      setStatus("error")
    }
  }

  return (
    <section id="demo" className="relative scroll-mt-20 overflow-hidden bg-surface-deep py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-y-0 left-0 w-full opacity-35 lg:w-1/2 motion-reduce:hidden">
        <Radar key={theme.accent + theme.surfaceDeep} color={theme.accent} backgroundColor={theme.surfaceDeep} ringCount={8} spokeCount={12} brightness={0.7} speed={0.6} scale={0.55} enableMouseInteraction={false} />
      </div>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-surface-deep/60 to-surface-deep" />

      <div className="relative mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:px-10">
        <div className="flex flex-col justify-center">
          <BlurText
            as="h2"
            className="text-balance text-4xl font-semibold leading-[1.05] tracking-[-0.035em] text-white sm:text-6xl"
            text={["Veja sua operação rodando na ", { text: "Artenes.", className: "text-gradient-brand" }]}
          />
          <p className="mt-6 max-w-[48ch] text-lg leading-relaxed text-white/60">
            Mostramos o discador, a URA e o atendimento omnichannel montados para o seu segmento, e saímos com uma proposta para o tamanho da sua equipe.
          </p>
          <ul className="mt-8 space-y-3 text-white/70">
            {["Demonstração com o fluxo do seu negócio", "Proposta de plano e implantação", "Sem compromisso"].map((t) => (
              <li key={t} className="flex items-center gap-3">
                <CalendarCheck className="h-5 w-5 text-accent-light" /> {t}
              </li>
            ))}
          </ul>
          <div className="mt-9">
            <WhatsappCta label="Prefiro falar no WhatsApp" />
          </div>
        </div>

        <div className="rounded-3xl border border-white/[0.09] bg-surface-panel/90 p-6 shadow-[0_40px_120px_-40px_rgba(var(--accent-rgb),0.6)] backdrop-blur-xl sm:p-8">
          <AnimatePresence mode="wait">
            {status === "sent" ? (
              <motion.div key="ok" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="flex min-h-[460px] flex-col items-center justify-center text-center">
                <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 300, damping: 16, delay: 0.1 }}>
                  <CheckCircle2 className="h-14 w-14 text-emerald-400" />
                </motion.span>
                <h3 className="mt-5 text-2xl font-semibold text-white">Pedido de demonstração enviado</h3>
                <p className="mt-2 max-w-[36ch] text-white/60">Nossa equipe vai entrar em contato pelo telefone ou e-mail informado para combinar o melhor horário.</p>
              </motion.div>
            ) : (
              <motion.form key="form" onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-4 sm:grid-cols-2" exit={{ opacity: 0, y: -10 }}>
                <h3 className="text-xl font-semibold text-white sm:col-span-2">Agendar demonstração</h3>

                <Field label="Nome" htmlFor="name" error={errors.name?.message}>
                  <input id="name" autoComplete="name" className={field} aria-invalid={!!errors.name} {...register("name")} />
                </Field>
                <Field label="E-mail de trabalho" htmlFor="email" error={errors.email?.message}>
                  <input id="email" type="email" autoComplete="email" className={field} aria-invalid={!!errors.email} {...register("email")} />
                </Field>
                <Field label="Telefone ou WhatsApp" htmlFor="phone" error={errors.phone?.message}>
                  <input id="phone" type="tel" autoComplete="tel" placeholder="(11) 90000-0000" className={field} aria-invalid={!!errors.phone} {...register("phone")} />
                </Field>
                <Field label="Empresa" htmlFor="company" error={errors.company?.message}>
                  <input id="company" autoComplete="organization" className={field} aria-invalid={!!errors.company} {...register("company")} />
                </Field>
                <Field label="Segmento" htmlFor="segment" error={errors.segment?.message}>
                  <select id="segment" defaultValue="" className={`${field} appearance-none`} aria-invalid={!!errors.segment} {...register("segment")}>
                    <option value="" disabled className="bg-surface-panel">
                      Escolha
                    </option>
                    {segmentOptions.map((o) => (
                      <option key={o} value={o} className="bg-surface-panel">
                        {o}
                      </option>
                    ))}
                  </select>
                </Field>
                <Field label="Pessoas no atendimento" htmlFor="team" error={errors.team?.message}>
                  <select id="team" defaultValue="" className={`${field} appearance-none`} aria-invalid={!!errors.team} {...register("team")}>
                    <option value="" disabled className="bg-surface-panel">
                      Escolha
                    </option>
                    {teamOptions.map((o) => (
                      <option key={o} value={o} className="bg-surface-panel">
                        {o}
                      </option>
                    ))}
                  </select>
                </Field>

                <fieldset className="sm:col-span-2">
                  <legend className="mb-2 text-sm text-white/70">O que você quer ver na demonstração?</legend>
                  <div className="flex flex-wrap gap-2">
                    {interestOptions.map((i) => {
                      const on = interests.includes(i)
                      return (
                        <button
                          type="button"
                          key={i}
                          aria-pressed={on}
                          onClick={() => toggleInterest(i)}
                          className={`rounded-full border px-3.5 py-1.5 text-sm outline-none transition-colors focus-visible:ring-2 focus-visible:ring-accent-light ${
                            on ? "border-accent-light/60 bg-accent/30 text-white" : "border-white/10 text-white/55 hover:border-white/25 hover:text-white/80"
                          }`}
                        >
                          {i}
                        </button>
                      )
                    })}
                  </div>
                </fieldset>

                {status === "error" && <p className="rounded-xl border border-red-400/30 bg-red-400/10 px-4 py-3 text-sm text-red-200 sm:col-span-2">{serverMessage}</p>}

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="mt-2 inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-[15px] font-semibold text-cta-foreground outline-none transition-shadow hover:shadow-[0_0_32px_rgba(var(--accent-rgb),0.55)] focus-visible:ring-2 focus-visible:ring-accent-light disabled:opacity-70 sm:col-span-2"
                  style={{ background: "linear-gradient(120deg, var(--cta-from), var(--cta-to))" }}
                >
                  {status === "sending" && <Loader2 className="h-4 w-4 animate-spin" />}
                  {status === "sending" ? "Enviando pedido…" : "Agendar demonstração"}
                </button>
                <p className="text-xs text-white/35 sm:col-span-2">Usamos seus dados só para entrar em contato sobre a demonstração.</p>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
