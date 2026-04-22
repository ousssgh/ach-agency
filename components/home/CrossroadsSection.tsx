'use client'

import { motion } from 'framer-motion'
import AnimatedHeading from '@/components/ui/AnimatedHeading'

const pillars = [
  {
    title: 'Élégance',
    subtitle: 'Intemporelle',
    description: 'Chaque création reflète une esthétique soignée qui transcende les tendances et positionne votre marque dans la durée.',
  },
  {
    title: 'Créativité',
    subtitle: 'Audacieuse',
    description: "Nous concevons des concepts originaux et des campagnes mémorables qui captent l'attention et suscitent l'émotion.",
  },
  {
    title: 'Impact',
    subtitle: 'Mesurable',
    description: 'Nos stratégies sont ancrées dans la data. Chaque décision vise des résultats concrets et un ROI démontrable.',
  },
]

export default function CrossroadsSection() {
  return (
    <section className="bg-charcoal text-white py-24 px-6 md:px-16">
      <div className="max-w-5xl mx-auto">
        <AnimatedHeading className="text-center mb-16">
          <p className="font-headline text-xs tracking-widest uppercase text-white/40 mb-4">
            Notre Philosophie
          </p>
          <h2 className="font-headline text-3xl md:text-4xl font-bold uppercase tracking-wider leading-snug">
            AU CROISEMENT DE L&apos;ESTHÉTIQUE
            <br />ET DE LA PERFORMANCE
          </h2>
        </AnimatedHeading>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {pillars.map((pillar, i) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
            >
              <p className="font-headline text-sm tracking-widest text-white/30 uppercase mb-1">
                {pillar.title}
              </p>
              <h3 className="font-headline text-xl italic text-white mb-4">{pillar.subtitle}</h3>
              <div className="w-8 h-px bg-primary mb-4" />
              <p className="font-body text-sm text-white/60 leading-relaxed">{pillar.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
