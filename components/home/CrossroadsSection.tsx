'use client'

import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from '@/lib/gsap'
import AnimatedHeading from '@/components/ui/AnimatedHeading'

const pillars = [
  {
    title: 'Élégance',
    subtitle: 'Intemporelle',
    description: 'Une esthétique raffinée qui traverse les époques sans perdre de sa superbe. Nous ne suivons pas les tendances, nous les créons pour privilégier le durable.',
  },
  {
    title: 'Créativité',
    subtitle: 'Audacieuse',
    description: "Repousser les frontières du conventionnel pour capter l'attention. Chaque projet est une toile vierge où l'imagination prend le pouvoir.",
  },
  {
    title: 'Impact',
    subtitle: 'Mesurable',
    description: "Des stratégies conçues non seulement pour plaire à l'œil, mais pour générer une croissance tangible, mesurable et durable pour votre entreprise.",
  },
]

export default function CrossroadsSection() {
  const pillarsRef = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    gsap.from(Array.from(pillarsRef.current!.children), {
      opacity: 0,
      y: 20,
      duration: 0.55,
      stagger: 0.12,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: pillarsRef.current,
        start: 'top 90%',
        toggleActions: 'play none none none',
      },
    })
  }, { scope: pillarsRef })

  return (
    <section className="flex min-h-[80vh]">
      {/* Left: editorial photo — 1/3 viewport width */}
      <div
        className="hidden md:block bg-cover bg-center bg-charcoal-light"
        style={{ backgroundImage: 'url(/images/crossroads-editorial.jpg)', width: '33.333vw', flexShrink: 0 }}
      />

      {/* Right: burgundy background — remaining 2/3 */}
      <div className="w-full md:flex-1 bg-primary text-white flex items-center py-16 px-10 md:px-16">
        <div className="max-w-lg w-full">
          <AnimatedHeading className="mb-8">
            <p className="font-poppins text-xs tracking-widest text-white/50 uppercase mb-4">
              Notre Philosophie
            </p>
            <h2 className="font-poppins font-semibold uppercase leading-tight" style={{ fontSize: '32px' }}>
              AU CROISEMENT DE L&apos;ESTHÉTIQUE ET DE LA PERFORMANCE
            </h2>
            <div className="w-12 h-px bg-white/40 mt-6" />
          </AnimatedHeading>

          <div ref={pillarsRef} className="flex flex-col gap-8">
            {pillars.map((pillar) => (
              <div key={pillar.title}>
                <p className="mb-2">
                  <span className="font-poppins font-semibold text-lg">{pillar.title} </span>
                  <span className="font-italiana text-2xl" style={{ fontWeight: 400 }}>{pillar.subtitle}</span>
                </p>
                <p className="font-body text-sm text-white/70 leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
