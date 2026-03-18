export function SocialProof() {
  const companies = [
    "TechCorp",
    "Innovate",
    "CloudBase",
    "DataFlow",
    "NextGen",
    "Synergy",
  ]

  return (
    <section className="border-y border-border bg-secondary/30 py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="mb-8 text-center text-sm font-medium text-muted-foreground">
          Empresas que confiam na NexusAI
        </p>
        <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-12">
          {companies.map((company) => (
            <div
              key={company}
              className="text-xl font-bold tracking-tight text-muted-foreground/50 transition-colors hover:text-muted-foreground"
            >
              {company}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
