import type { Metadata } from 'next'
import AboutHero from '@/components/about/AboutHero'
import PartnersMarquee from '@/components/about/PartnersMarquee'
import EditorialSection from '@/components/about/EditorialSection'
import MissionSection from '@/components/about/MissionSection'
import AboutCTA from '@/components/about/AboutCTA'

export const metadata: Metadata = {
  title: 'À Propos — ACH Agency',
  description: "Découvrez l'histoire et la mission d'ACH Agency, votre partenaire marketing 360°.",
}

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <PartnersMarquee />
      <EditorialSection />
      <MissionSection />
      <AboutCTA />
    </>
  )
}
