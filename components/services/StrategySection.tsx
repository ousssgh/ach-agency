'use client'

import { motion } from 'framer-motion'
import AnimatedHeading from '@/components/ui/AnimatedHeading'

const subServices = [
  {
    title: 'Audit et analyse de marque',
    description: 'Diagnostic complet de votre positionnement actuel pour identifier vos forces, faiblesses et opportunités de croissance.',
  },
  {
    title: 'Positionnement et ciblage',
    description: "Définition précise de votre cible idéale et construction d'un positionnement différenciateur et cohérent.",
  },
  {
    title: 'Stratégie marketing globale',
    description: "Élaboration d'une stratégie marketing transversale, adaptée à vos objectifs et à votre secteur.",
  },
  {
    title: 'Plans de communication',
    description: 'Planification détaillée de vos actions de communication pour diffuser le bon message, au bon moment.',
  },
]

export default function StrategySection() {
  return (
    <section className="bg-cream-dark py-20 px-6 md:px-16">
      <div className="max-w-5xl mx-auto">
        <AnimatedHeading className="mb-12">
          <p className="font-body text-xs tracking-widest uppercase text-primary mb-2">01 /</p>
          <h2 className="font-headline text-2xl md:text-3xl font-bold text-charcoal uppercase tracking-wider">
            STRATÉGIE MARKETING
          </h2>
          <div className="w-8 h-px bg-primary mt-3" />
        </AnimatedHeading>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-10">
          {subServices.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <h3 className="font-body text-sm font-semibold text-charcoal mb-2 tracking-wide">{service.title}</h3>
              <p className="font-body text-sm text-charcoal-light leading-relaxed">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
