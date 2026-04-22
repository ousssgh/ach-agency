'use client'

import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from '@/lib/gsap'
import AnimatedHeading from '@/components/ui/AnimatedHeading'

const expertises = [
  {
    title: 'Stratégie & Conseil',
    description: 'Une vision claire et différenciante pour guider votre marque vers une croissance durable et cohérente.',
    img: '/images/expertise-strategie.jpg',
  },
  {
    title: 'Branding & Identité Visuelle',
    description: "Des identités fortes et intemporelles qui traduisent l'essence de votre marque avec élégance.",
    img: '/images/expertise-branding.jpg',
  },
  {
    title: 'Digital Marketing',
    description: 'Des stratégies digitales pour accroître votre visibilité et convertir votre audience avec précision.',
    img: '/images/expertise-digital.jpg',
  },
]

export default function ExpertisesSection() {
  const gridRef = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    gsap.from(Array.from(gridRef.current!.children), {
      opacity: 0,
      y: 30,
      duration: 0.55,
      stagger: 0.12,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: gridRef.current,
        start: 'top 90%',
        toggleActions: 'play none none none',
      },
    })
  }, { scope: gridRef })

  return (
    <section className="bg-cream py-20 px-6 md:px-16">
      <div className="max-w-6xl mx-auto">
        <AnimatedHeading className="mb-10">
          <h2 className="font-poppins font-semibold uppercase tracking-wider text-primary" style={{ fontSize: '36px' }}>
            NOS EXPERTISES
          </h2>
        </AnimatedHeading>

        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {expertises.map((item) => (
            <div key={item.title}>
              <div
                className="w-full aspect-[4/3] bg-charcoal/20 bg-cover bg-center mb-4"
                style={{ backgroundImage: `url(${item.img})` }}
              />
              <h3 className="font-headline text-lg font-bold text-charcoal mb-2">{item.title}</h3>
              <p className="font-body text-sm text-charcoal-light leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
