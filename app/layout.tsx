import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import './globals.css'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import ScrollProgress from '@/components/ui/ScrollProgress'
import PageTransition from '@/components/ui/PageTransition'

export const metadata: Metadata = {
  title: {
    default: 'ACH Agency — Marketing 360°',
    template: '%s — ACH Agency',
  },
  description: "ACH Agency, votre partenaire marketing 360° spécialisé dans la création de stratégies complètes, performantes et sur mesure pour votre marque.",
  keywords: ['marketing', 'agence marketing', 'branding', 'digital marketing', 'stratégie', 'ACH Agency'],
  openGraph: {
    type: 'website',
    siteName: 'ACH Agency',
    title: 'ACH Agency — Marketing 360°',
    description: "Votre partenaire marketing 360° pour une croissance durable.",
    locale: 'fr_FR',
  },
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr">
      <body>
        <ScrollProgress />
        <Navbar />
        <main className="pt-[60px]">
          <PageTransition>{children}</PageTransition>
        </main>
        <Footer />
      </body>
    </html>
  )
}
