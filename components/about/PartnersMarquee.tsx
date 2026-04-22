'use client'

import { motion } from 'framer-motion'

const partners = [
  'PARTENAIRES', 'PARTENARIAT', 'PARTENAIRES', 'PARTENARIAT',
  'PARTENAIRES', 'PARTENARIAT', 'PARTENAIRES', 'PARTENARIAT',
]

export default function PartnersMarquee() {
  return (
    <div className="bg-cream-dark py-5 overflow-hidden border-y border-charcoal/10">
      <motion.div
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        className="flex gap-12 whitespace-nowrap"
      >
        {[...partners, ...partners].map((p, i) => (
          <span key={i} className="font-headline text-xs tracking-widest uppercase text-charcoal/40">
            {p}
          </span>
        ))}
      </motion.div>
    </div>
  )
}
