import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import './globals.css'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import ScrollProgress from '@/components/ui/ScrollProgress'
import PageTransition from '@/components/ui/PageTransition'

export const metadata: Metadata = {
  title: 'ACH Agency — Marketing 360°',
  description: "ACH Agency, votre partenaire marketing 360° spécialisé dans la création de stratégies complètes, performantes et sur mesure.",
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr">
      <body>
        <ScrollProgress />
        <Navbar />
        <main className="pt-[72px]">
          <PageTransition>{children}</PageTransition>
        </main>
        <Footer />
      </body>
    </html>
  )
}
