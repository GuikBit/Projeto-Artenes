"use client"

import { useState, useEffect, useSyncExternalStore } from "react"

function getColors() {
  if (typeof window === "undefined") {
    return {
      accent: "#365bd1",
      accentLight: "#6b8cff",
      accentSecondary: "#C74BF2",
      surfaceDark: "#060010",
    }
  }
  const s = getComputedStyle(document.documentElement)
  return {
    accent: s.getPropertyValue("--accent-hex").trim() || "#365bd1",
    accentLight: s.getPropertyValue("--accent-light").trim() || "#6b8cff",
    accentSecondary: s.getPropertyValue("--accent-secondary").trim() || "#C74BF2",
    surfaceDark: s.getPropertyValue("--surface-dark").trim() || "#060010",
  }
}

/**
 * Returns resolved theme hex colors. Updates when .theme-solar is toggled.
 */
export function useThemeColors() {
  const [colors, setColors] = useState(getColors)

  useEffect(() => {
    const update = () => setColors(getColors())
    update()

    const observer = new MutationObserver(update)
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    })
    return () => observer.disconnect()
  }, [])

  return colors
}
