import { fileURLToPath } from 'node:url'
import path from 'node:path'

const projectRoot = path.dirname(fileURLToPath(import.meta.url))

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Fixa a raiz do projeto: existe um package-lock.json solto em uma pasta acima
  // (Desktop\Guikbit) que fazia o Next/Turbopack escolher a raiz errada e não
  // encontrar o 'tailwindcss'.
  turbopack: {
    root: projectRoot,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
}

export default nextConfig
