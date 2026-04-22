'use client'

import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from '@/lib/gsap'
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
  const reasonsRef = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    gsap.from(Array.from(reasonsRef.current!.children), {
      opacity: 0,
      y: 20,
      duration: 0.5,
      stagger: 0.1,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: reasonsRef.current,
        start: 'top 90%',
        toggleActions: 'play none none none',
      },
    })
  }, { scope: reasonsRef })

  return (
    <section className="bg-section-dark text-white py-16 px-6 md:px-16 rounded-t-3xl -mt-6 relative z-10">
      <div className="max-w-4xl mx-auto">
        <AnimatedHeading className="text-center mb-14">
          <h2 className="text-2xl md:text-3xl">
            <span className="font-italiana" style={{ fontSize: '32px', fontWeight: 400 }}>Pourquoi choisir </span>
            <span className="font-poppins font-semibold uppercase tracking-wider" style={{ fontSize: '28px' }}>ACH AGENCY</span>
          </h2>
        </AnimatedHeading>

        <div ref={reasonsRef} className="flex flex-col">
          {reasons.map((reason, i) => (
            <div key={reason.label}>
              {i > 0 && <div className="w-full h-px bg-white/10 my-8" />}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
                <p className="font-headline text-lg text-white/90">{reason.label}</p>
                <p className="font-body text-sm text-white/55 leading-relaxed">{reason.description}</p>
              </div>
            </div>
          ))}
          <div className="w-full h-px bg-white/10 mt-8" />
        </div>
      </div>
    </section>
  )
}
