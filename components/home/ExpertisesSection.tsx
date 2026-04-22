'use client'

import { motion } from 'framer-motion'
import AnimatedHeading from '@/components/ui/AnimatedHeading'

const expertises = [
  {
    title: 'Stratégie & Conseil',
    description: "Analyse approfondie de votre marché, définition de vos objectifs et élaboration d'une feuille de route stratégique sur mesure.",
  },
  {
    title: 'Branding & Identité Visuelle',
    description: 'Création ou refonte de votre identité de marque : logo, charte graphique, guidelines — une image cohérente et mémorable.',
  },
  {
    title: 'Digital Marketing',
    description: 'SEO, social media, campagnes publicitaires et content marketing pour maximiser votre visibilité et générer des leads qualifiés.',
  },
]

export default function ExpertisesSection() {
  return (
    <section className="bg-cream py-24 px-6 md:px-16">
      <div className="max-w-5xl mx-auto">
        <AnimatedHeading className="mb-16">
          <h2 className="font-headline text-3xl md:text-4xl font-bold uppercase tracking-wider text-charcoal">
            NOS EXPERTISES
          </h2>
          <div className="w-12 h-px bg-primary mt-4" />
        </AnimatedHeading>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {expertises.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.55, delay: i * 0.12 }}
              className="group"
            >
              <div className="w-full aspect-[4/3] bg-charcoal/20 mb-6 overflow-hidden">
                <div className="w-full h-full bg-charcoal/15 group-hover:bg-charcoal/25 transition-colors duration-500" />
              </div>
              <h3 className="font-headline text-lg font-bold text-charcoal mb-3">{item.title}</h3>
              <p className="font-body text-sm text-charcoal-light leading-relaxed">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
