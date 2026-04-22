'use client'

import { motion } from 'framer-motion'
import AnimatedHeading from '@/components/ui/AnimatedHeading'
import Button from '@/components/ui/Button'

const reasons = [
  {
    label: 'Approche 360° personnalisée',
    description: "Stratégie complète, de l'identité à la performance digitale, pensée pour votre marque.",
  },
  {
    label: 'Créativité & performance',
    description: "Des idées audacieuses ancrées dans la data — esthétique et résultats, jamais l'un sans l'autre.",
  },
  {
    label: 'Accompagnement sur mesure',
    description: "Une équipe dédiée, réactive, qui s'implique comme si votre succès était le nôtre.",
  },
]

export default function WhyACHSection() {
  return (
    <section className="bg-cream-dark py-24 px-6 md:px-16">
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        <AnimatedHeading>
          <p className="font-headline italic text-primary text-lg mb-2">Pourquoi choisir</p>
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-charcoal uppercase tracking-wider mb-8">
            ACH AGENCY
          </h2>
          <Button href="/contact">Démarrer un projet</Button>
        </AnimatedHeading>

        <div className="flex flex-col gap-8">
          {reasons.map((reason, i) => (
            <motion.div
              key={reason.label}
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.55, delay: i * 0.12 }}
            >
              <p className="font-body text-xs tracking-widest uppercase font-semibold text-primary mb-2">
                {reason.label}
              </p>
              <p className="font-body text-sm text-charcoal-light leading-relaxed">{reason.description}</p>
              <div className="w-full h-px bg-charcoal/10 mt-6" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
