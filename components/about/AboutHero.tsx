'use client'

import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from '@/lib/gsap'

export default function AboutHero() {
  const h1Ref = useRef<HTMLHeadingElement>(null)
  const pRef = useRef<HTMLParagraphElement>(null)

  useGSAP(() => {
    gsap.from(h1Ref.current, { opacity: 0, y: 40, duration: 0.8, ease: 'power2.out' })
    gsap.from(pRef.current, { opacity: 0, y: 20, duration: 0.6, delay: 0.3, ease: 'power2.out' })
  }, [])

  return (
    <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden bg-charcoal">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-30"
        style={{ backgroundImage: 'url(/images/about-hero.jpg)' }}
      />
      <div className="relative z-10 text-center text-white px-6 max-w-4xl mx-auto">
        <h1
          ref={h1Ref}
          className="font-headline text-5xl md:text-7xl font-bold leading-tight"
        >
          L&apos;Art{' '}
          <span className="font-normal italic text-cream">de</span>
          <br />
          <span className="font-normal italic text-cream">L&apos;Exceptionnel</span>
        </h1>
        <p
          ref={pRef}
          className="font-body text-sm text-white/60 mt-6 max-w-xl mx-auto leading-relaxed"
        >
          ACH Agency façonne des identités de marque qui transcendent l&apos;ordinaire,
          alliant esthétique raffinée et performance marketing pour une croissance durable.
        </p>
      </div>
    </section>
  )
}
