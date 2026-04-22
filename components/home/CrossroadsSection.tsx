'use client'

import { motion } from 'framer-motion'
import AnimatedHeading from '@/components/ui/AnimatedHeading'

const pillars = [
  {
    title: 'Élégance',
    subtitle: 'Intemporelle',
    description: 'Une esthétique raffinée qui traverse les époques sans perdre de sa superbe. Nous ne suivons pas les tendances, nous les créons pour privilégier le durable.',
  },
  {
    title: 'Créativité',
    subtitle: 'Audacieuse',
    description: "Repousser les frontières du conventionnel pour capter l'attention. Chaque projet est une toile vierge où l'imagination prend le pouvoir.",
  },
  {
    title: 'Impact',
    subtitle: 'Mesurable',
    description: "Des stratégies conçues non seulement pour plaire à l'œil, mais pour générer une croissance tangible, mesurable et durable pour votre entreprise.",
  },
]

export default function CrossroadsSection() {
  return (
    <section className="flex min-h-[80vh]">
      {/* Left: editorial photo */}
      <div
        className="hidden md:block w-1/2 bg-cover bg-center bg-charcoal-light"
        style={{ backgroundImage: 'url(/images/crossroads-editorial.jpg)' }}
      />

      {/* Right: burgundy background */}
      <div className="w-full md:w-1/2 bg-primary text-white flex items-center py-16 px-10 md:px-16">
        <div className="max-w-lg w-full">
          <AnimatedHeading className="mb-8">
            <p className="font-body text-xs tracking-widest text-white/50 uppercase mb-4">
              Notre Philosophie
            </p>
            <h2 className="font-headline text-3xl md:text-4xl font-bold uppercase leading-tight">
              AU CROISEMENT DE L&apos;ESTHÉTIQUE ET DE LA PERFORMANCE
            </h2>
            <div className="w-12 h-px bg-white/40 mt-6" />
          </AnimatedHeading>

          <div className="flex flex-col gap-8">
            {pillars.map((pillar, i) => (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.55, delay: i * 0.12 }}
              >
                <p className="font-headline text-lg mb-2">
                  <span className="font-bold">{pillar.title} </span>
                  <span className="italic font-normal">{pillar.subtitle}</span>
                </p>
                <p className="font-body text-sm text-white/70 leading-relaxed">
                  {pillar.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
