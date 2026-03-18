import type { Metadata, Viewport } from 'next'
import { Geist } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { StructuredData } from './structured-data'
import './globals.css'

const geist = Geist({
  subsets: ["latin"],
  variable: '--font-geist'
});

export const metadata: Metadata = {
  metadataBase: new URL('https://nexusai.com.br'),
  title: 'NexusAI | Plataforma de Comunicação e Automação com IA',
  description: 'Discador automático com IA, URA inteligente, atendimento omnichannel e chatbot com IA WhatsApp. Automatize seu atendimento e aumente suas vendas com inteligência artificial.',
  keywords: ['discador automático com IA', 'URA inteligente', 'atendimento omnichannel', 'automação de atendimento', 'chatbot com IA WhatsApp', 'agentes de voz IA'],
  authors: [{ name: 'NexusAI' }],
  creator: 'NexusAI',
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: 'https://nexusai.com.br',
    siteName: 'NexusAI',
    title: 'NexusAI | Plataforma de Comunicação e Automação com IA',
    description: 'Discador automático com IA, URA inteligente, atendimento omnichannel e chatbot com IA WhatsApp. Automatize seu atendimento e aumente suas vendas.',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'NexusAI - Plataforma de Comunicação e Automação com IA' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NexusAI | Plataforma de Comunicação e Automação com IA',
    description: 'Discador automático com IA, URA inteligente, atendimento omnichannel e chatbot com IA WhatsApp.',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: { canonical: '/' },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  themeColor: '#0a0a0a',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR">
      <body className={`${geist.variable} font-sans antialiased`}>
        <StructuredData />
        {children}
        <Analytics />
      </body>
    </html>
  )
}
