'use client'

import { motion } from 'framer-motion'
import AnimatedHeading from '@/components/ui/AnimatedHeading'

const reasons = [
  {
    label: 'Approche 100 % personnalisée',
    description: 'Nous ne livrons rien de moins que la perfection. Chaque pixel, chaque mot est pensé pour garantir une qualité irréprochable.',
  },
  {
    label: 'Créativité et performance',
    description: "Nous anticipons les codes du luxe de demain pour vous donner une longueur d'avance sur vos concurrents.",
  },
  {
    label: 'Accompagnement Sur-Mesure',
    description: 'Une équipe dédiée, disponible et réactive, qui considère votre succès comme le sien.',
  },
]

export default function WhyACHSection() {
  return (
    <section className="bg-section-dark text-white py-16 px-6 md:px-16 rounded-t-3xl -mt-6 relative z-10">
      <div className="max-w-4xl mx-auto">
        <AnimatedHeading className="text-center mb-14">
          <h2 className="text-2xl md:text-3xl">
            <span className="font-italiana" style={{ fontSize: '32px', fontWeight: 400 }}>Pourquoi choisir </span>
            <span className="font-poppins font-semibold uppercase tracking-wider" style={{ fontSize: '28px' }}>ACH AGENCY</span>
          </h2>
        </AnimatedHeading>

        <div className="flex flex-col">
          {reasons.map((reason, i) => (
            <motion.div
              key={reason.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              {i > 0 && <div className="w-full h-px bg-white/10 my-8" />}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
                <p className="font-headline text-lg text-white/90">{reason.label}</p>
                <p className="font-body text-sm text-white/55 leading-relaxed">{reason.description}</p>
              </div>
            </motion.div>
          ))}
          <div className="w-full h-px bg-white/10 mt-8" />
        </div>
      </div>
    </section>
  )
}
