'use client'

import { motion } from 'framer-motion'
import Button from '@/components/ui/Button'

export default function HeroSection() {
  return (
    <>
      {/* Section 1 — Full-screen photo splash with logo */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-charcoal">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: 'url(/images/hero-bg.jpg)' }}
        />
        <div className="absolute inset-0 bg-charcoal/40" />

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="relative z-10 flex flex-col items-center text-white text-center"
        >
          {/* Logo mark approximation */}
          <span
            className="font-headline italic leading-none"
            style={{ fontSize: '100px', fontWeight: 400, lineHeight: 1 }}
          >
            a
          </span>
          <span className="font-headline text-lg font-bold tracking-[0.3em] uppercase mt-2">
            ACH AGENCY
          </span>
        </motion.div>
      </section>

      {/* Section 2 — Cream headline + body + CTAs */}
      <section className="bg-cream py-24 px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl mx-auto"
        >
          <h1 className="leading-tight text-primary mb-6">
            <span className="font-italiana" style={{ fontSize: '64px', fontWeight: 400, lineHeight: 1.1 }}>L&apos;excellence </span>
            <span className="font-poppins font-semibold uppercase" style={{ fontSize: '45px', lineHeight: 1.1 }}>AU SERVICE</span>
            <br />
            <span className="font-poppins font-semibold uppercase" style={{ fontSize: '45px', lineHeight: 1.1 }}>DE VOTRE </span>
            <span className="font-italiana" style={{ fontSize: '64px', fontWeight: 400, lineHeight: 1.1 }}>image!</span>
          </h1>

          <p className="font-body text-sm text-charcoal-light leading-relaxed max-w-xl mx-auto mb-10">
            ACH Agency est une agence de marketing 360° spécialisée dans
            la création de stratégies complètes, performantes et sur mesure.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button href="/services" variant="primary">Découvrir nos services</Button>
            <Button href="/contact" variant="outline">Nous contacter</Button>
          </div>
        </motion.div>
      </section>
    </>
  )
}
