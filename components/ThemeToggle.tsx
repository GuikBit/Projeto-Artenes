"use client"

import { useState, useEffect } from "react"
import { Palette } from "lucide-react"

const themes = [
  { id: "",              label: "Original",      accent: "#365bd1", icon: "💎" },
  { id: "theme-solar",   label: "Solar Warmth",  accent: "#E07A3A", icon: "🔥" },
  { id: "theme-emerald", label: "Emerald Rose",  accent: "#34D399", icon: "🌿" },
  { id: "theme-copper",  label: "Copper Teal",   accent: "#D4845A", icon: "🪙" },
  { id: "theme-arctic",  label: "Arctic Aurora",  accent: "#22D3EE", icon: "❄️" },
  { id: "theme-gold",    label: "Midnight Gold",  accent: "#D4A853", icon: "✨" },
] as const

const themeClasses = themes.map((t) => t.id).filter(Boolean)

export function ThemeToggle() {
  const [index, setIndex] = useState(0)
  const [showLabel, setShowLabel] = useState(false)

  useEffect(() => {
    const classes = document.documentElement.classList
    const found = themes.findIndex((t) => t.id && classes.contains(t.id))
    if (found !== -1) setIndex(found)
  }, [])

  const cycle = () => {
    const next = (index + 1) % themes.length
    const el = document.documentElement.classList

    // Remove all theme classes
    themeClasses.forEach((cls) => el.remove(cls))

    // Add the new one (if not default)
    const theme = themes[next]
    if (theme.id) el.add(theme.id)

    setIndex(next)

    // Flash the label
    setShowLabel(true)
    setTimeout(() => setShowLabel(false), 1800)
  }

  const current = themes[index]

  return (
    <div className="fixed bottom-5 right-5 z-[200] flex items-center gap-2">
      {/* Theme label */}
      <div
        className="overflow-hidden transition-all duration-500 ease-out"
        style={{
          maxWidth: showLabel ? "240px" : "0px",
          opacity: showLabel ? 1 : 0,
        }}
      >
        <div
          className="whitespace-nowrap rounded-full border border-border bg-card/95 backdrop-blur-md px-3 py-2 text-xs font-medium shadow-lg"
          style={{ color: current.accent }}
        >
          {current.icon} {current.label}
        </div>
      </div>

      {/* Toggle button */}
      <button
        onClick={cycle}
        className="group relative flex h-12 w-12 items-center justify-center rounded-full border border-border bg-card shadow-lg backdrop-blur-md transition-all duration-300 hover:scale-110 hover:shadow-xl"
        aria-label={`Tema atual: ${current.label}. Clique para trocar.`}
        title={`${current.label} — clique para trocar`}
      >
        {/* Colored ring indicator */}
        <span
          className="absolute inset-0 rounded-full opacity-20 transition-colors duration-500"
          style={{ boxShadow: `inset 0 0 12px ${current.accent}` }}
        />
        <Palette
          className="h-5 w-5 transition-colors duration-500"
          style={{ color: current.accent }}
        />
        {/* Step dots */}
        <span className="absolute -bottom-0.5 flex gap-0.5">
          {themes.map((_, i) => (
            <span
              key={i}
              className="h-1 rounded-full transition-all duration-300"
              style={{
                width: i === index ? "8px" : "3px",
                backgroundColor: i === index ? current.accent : "rgba(255,255,255,0.2)",
              }}
            />
          ))}
        </span>
      </button>
    </div>
  )
}
