import BlurText from "@/components/BlurText"

interface SectionHeadingProps {
  title: string
  /** Trecho final do título, com o gradiente da marca. */
  highlight?: string
  description?: string
  align?: "left" | "center"
}

export function SectionHeading({ title, highlight, description, align = "left" }: SectionHeadingProps) {
  const center = align === "center"
  return (
    <div className={center ? "mx-auto max-w-3xl text-center" : "max-w-2xl"}>
      <BlurText
        as="h2"
        className="text-balance text-3xl font-semibold leading-[1.08] tracking-[-0.03em] text-white sm:text-5xl"
        text={[
          title + (highlight ? " " : ""),
          ...(highlight ? [{ text: highlight, className: "text-gradient-brand" }] : []),
        ]}
      />
      {description && (
        <BlurText
          as="p"
          delay={0.25}
          stagger={0.015}
          className={`mt-5 text-pretty text-base leading-relaxed text-white/60 sm:text-lg ${center ? "mx-auto" : ""} max-w-[62ch]`}
          text={description}
        />
      )}
    </div>
  )
}
