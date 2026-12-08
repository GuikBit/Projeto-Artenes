"use client"

import { useState, useEffect, useSyncExternalStore } from "react"

/** Resolve uma variável de cor (inclusive color-mix/oklab) para #rrggbb, pintando 1 pixel num canvas. */
function resolveColor(name: string) {
  const probe = document.createElement("span")
  probe.style.color = `var(${name})`
  probe.style.display = "none"
  document.body.appendChild(probe)
  const css = getComputedStyle(probe).color
  probe.remove()
  const ctx = document.createElement("canvas").getContext("2d")
  if (!ctx || !css) return ""
  ctx.fillStyle = css
  ctx.fillRect(0, 0, 1, 1)
  const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data
  return "#" + [r, g, b].map((v) => v.toString(16).padStart(2, "0")).join("")
}

function getColors() {
  if (typeof window === "undefined") {
    return {
      accent: "#365bd1",
      accentLight: "#6b8cff",
      accentSecondary: "#C74BF2",
      surfaceDark: "#060010",
      surfaceDeep: "#04000c",
    }
  }
  const s = getComputedStyle(document.documentElement)
  return {
    accent: s.getPropertyValue("--accent-hex").trim() || "#365bd1",
    accentLight: s.getPropertyValue("--accent-light").trim() || "#6b8cff",
    accentSecondary: s.getPropertyValue("--accent-secondary").trim() || "#C74BF2",
    surfaceDark: s.getPropertyValue("--surface-dark").trim() || "#060010",
    surfaceDeep: resolveColor("--surface-deep") || "#04000c",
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
