import type { Metadata } from 'next'
import ServicesHero from '@/components/services/ServicesHero'
import Marketing360Section from '@/components/services/Marketing360Section'
import StrategySection from '@/components/services/StrategySection'
import ProjectsSection from '@/components/services/ProjectsSection'

export const metadata: Metadata = {
  title: 'Services — ACH Agency',
  description: 'Découvrez nos services de marketing 360° : stratégie, branding, digital et performance.',
}

export default function ServicesPage() {
  return (
    <>
      <ServicesHero />
      <Marketing360Section />
      <StrategySection />
      <ProjectsSection />
    </>
  )
}
