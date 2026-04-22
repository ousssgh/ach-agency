'use client'

import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from '@/lib/gsap'
import AnimatedHeading from '@/components/ui/AnimatedHeading'

const projects = Array.from({ length: 6 }, (_, i) => i + 1)

export default function ProjectsSection() {
  const gridRef = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    gsap.from(Array.from(gridRef.current!.children), {
      opacity: 0,
      scale: 0.95,
      duration: 0.5,
      stagger: 0.08,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: gridRef.current,
        start: 'top 90%',
        toggleActions: 'play none none none',
      },
    })
  }, { scope: gridRef })

  return (
    <section className="bg-charcoal py-24 px-6 md:px-16">
      <div className="max-w-5xl mx-auto">
        <AnimatedHeading className="mb-12">
          <h2 className="font-headline text-5xl md:text-7xl font-bold italic text-white">
            Nos Projets
          </h2>
        </AnimatedHeading>

        <div ref={gridRef} className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {projects.map((id) => (
            <div key={id} className="aspect-square bg-charcoal-light overflow-hidden group cursor-pointer">
              <div className="w-full h-full bg-white/5 group-hover:bg-white/10 transition-colors duration-300" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
