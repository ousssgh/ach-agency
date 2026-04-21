'use client'

import { motion } from 'framer-motion'

export default function ServicesHero() {
  return (
    <section className="relative min-h-[60vh] flex items-end pb-16 overflow-hidden bg-charcoal">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-25"
        style={{ backgroundImage: 'url(/images/services-hero.jpg)' }}
      />
      <div className="relative z-10 w-full px-6 md:px-16">
        <motion.h1
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="font-headline text-6xl md:text-9xl font-black text-white uppercase tracking-tight"
        >
          NOS SERVICES
        </motion.h1>
      </div>
    </section>
  )
}
