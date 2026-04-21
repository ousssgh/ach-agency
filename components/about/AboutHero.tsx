'use client'

import { motion } from 'framer-motion'

export default function AboutHero() {
  return (
    <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden bg-charcoal">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-30"
        style={{ backgroundImage: 'url(/images/about-hero.jpg)' }}
      />
      <div className="relative z-10 text-center text-white px-6 max-w-4xl mx-auto">
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="font-headline text-5xl md:text-7xl font-bold leading-tight"
        >
          L&apos;Art{' '}
          <span className="font-normal italic text-cream">de</span>
          <br />
          <span className="font-normal italic text-cream">L&apos;Exceptionnel</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="font-body text-sm text-white/60 mt-6 max-w-xl mx-auto leading-relaxed"
        >
          ACH Agency façonne des identités de marque qui transcendent l&apos;ordinaire,
          alliant esthétique raffinée et performance marketing pour une croissance durable.
        </motion.p>
      </div>
    </section>
  )
}
