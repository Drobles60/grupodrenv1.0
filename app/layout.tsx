import type { Metadata, Viewport } from 'next'
import { Inter, Space_Grotesk } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { Toaster } from 'sonner'
import './globals.css'

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-space-grotesk" });

export const metadata: Metadata = {
  title: 'Grupo Odren | Soluciones Tecnologicas SaaS',
  description: 'Grupo Odren: soluciones tecnologicas de vanguardia para impulsar tu negocio al siguiente nivel. Automatizacion, datos y cloud.',
  generator: 'v0.app',
  icons: {
    icon: '/images/logo-grupo-odren.jpeg',
    shortcut: '/images/logo-grupo-odren.jpeg',
    apple: '/images/logo-grupo-odren.jpeg',
  },
}

export const viewport: Viewport = {
  themeColor: '#2e8bc0',
  userScalable: true,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es">
      <body className={`${inter.variable} ${spaceGrotesk.variable} font-sans antialiased`}>
        {children}
        <Toaster richColors position="top-right" />
        <Analytics />
      </body>
    </html>
  )
}
