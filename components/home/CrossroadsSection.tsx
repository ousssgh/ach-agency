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
    <section className="bg-charcoal text-white min-h-[75vh] flex">
      {/* Left: editorial image */}
      <div
        className="hidden md:block w-1/2 bg-cover bg-center bg-charcoal-light"
        style={{ backgroundImage: 'url(/images/crossroads-editorial.jpg)' }}
      />

      {/* Right: text content */}
      <div className="w-full md:w-1/2 flex items-center py-24 px-8 md:px-16">
        <div className="max-w-lg">
          <AnimatedHeading className="mb-16">
            <p className="font-headline text-xs tracking-widest uppercase text-white/40 mb-4">
              Notre Philosophie
            </p>
            <h2 className="font-headline text-3xl md:text-4xl font-bold uppercase tracking-wider leading-snug">
              AU CROISEMENT DE L&apos;ESTHÉTIQUE
              <br />ET DE LA PERFORMANCE
            </h2>
          </AnimatedHeading>

          <div className="flex flex-col gap-10">
            {pillars.map((pillar, i) => (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
              >
                <p className="font-headline text-sm tracking-widest text-white/30 uppercase mb-1">
                  {pillar.title}
                </p>
                <h3 className="font-headline text-xl italic text-white mb-3">{pillar.subtitle}</h3>
                <div className="w-8 h-px bg-primary mb-3" />
                <p className="font-body text-sm text-white/60 leading-relaxed">{pillar.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
