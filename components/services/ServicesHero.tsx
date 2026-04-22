'use client'

import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from '@/lib/gsap'

export default function ServicesHero() {
  const h1Ref = useRef<HTMLHeadingElement>(null)

  useGSAP(() => {
    gsap.from(h1Ref.current, {
      opacity: 0,
      y: 60,
      duration: 0.9,
      ease: 'power2.out',
    })
  }, [])

  return (
    <section className="relative min-h-[85vh] flex items-end pb-16 overflow-hidden bg-charcoal">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-25"
        style={{ backgroundImage: 'url(/images/services-hero.jpg)' }}
      />
      <div className="relative z-10 w-full px-6 md:px-16">
        <h1
          ref={h1Ref}
          className="font-headline text-6xl md:text-9xl font-black text-white uppercase tracking-tight"
        >
          NOS SERVICES
        </h1>
      </div>
    </section>
  )
}
