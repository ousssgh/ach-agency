'use client'

import { motion } from 'framer-motion'
import AnimatedHeading from '@/components/ui/AnimatedHeading'
import Button from '@/components/ui/Button'

export default function EditorialSection() {
  return (
    <section className="bg-charcoal text-white py-24 px-6 md:px-16">
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.7 }}
          className="aspect-[3/4] bg-charcoal-light overflow-hidden"
        >
          <div
            className="w-full h-full bg-cover bg-center"
            style={{ backgroundImage: 'url(/images/about-editorial.jpg)' }}
          />
        </motion.div>

        <AnimatedHeading>
          <p className="text-xs tracking-widest text-white/30 uppercase font-body mb-6">Notre Identité</p>
          <blockquote className="font-headline text-xl md:text-2xl font-bold leading-snug mb-6">
            &ldquo;CHEZ ACH AGENCY, CHAQUE PROJET EST AVANT TOUT UNE RENCONTRE HUMAINE.&rdquo;
          </blockquote>
          <p className="font-body text-sm text-white/60 leading-relaxed mb-8">
            Nous croyons que les meilleures stratégies naissent d&apos;une écoute profonde.
            Avant d&apos;être des experts en marketing, nous sommes des partenaires qui s&apos;investissent
            dans votre réussite comme dans la nôtre.
          </p>
          <Button href="/services" variant="outline-light">Découvrir nos services</Button>
        </AnimatedHeading>
      </div>
    </section>
  )
}
