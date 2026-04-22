'use client'

import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from '@/lib/gsap'

const partners = [
  'PARTENAIRES', 'PARTENARIAT', 'PARTENAIRES', 'PARTENARIAT',
  'PARTENAIRES', 'PARTENARIAT', 'PARTENAIRES', 'PARTENARIAT',
]

export default function PartnersMarquee() {
  const trackRef = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    gsap.to(trackRef.current, {
      xPercent: -50,
      duration: 20,
      ease: 'none',
      repeat: -1,
    })
  }, { scope: trackRef })

  return (
    <div className="bg-cream-dark py-5 overflow-hidden border-y border-charcoal/10">
      <div ref={trackRef} className="flex gap-12 whitespace-nowrap">
        {[...partners, ...partners].map((p, i) => (
          <span key={i} className="font-headline text-xs tracking-widest uppercase text-charcoal/40">
            {p}
          </span>
        ))}
      </div>
    </div>
  )
}
