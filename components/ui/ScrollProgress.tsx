'use client'

import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap, ScrollTrigger } from '@/lib/gsap'

export default function ScrollProgress() {
  const barRef = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    gsap.set(barRef.current, { scaleX: 0, transformOrigin: 'left center' })
    ScrollTrigger.create({
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: (self) => {
        gsap.set(barRef.current, { scaleX: self.progress })
      },
    })
  }, [])

  return (
    <div
      ref={barRef}
      className="fixed top-0 left-0 right-0 h-0.5 bg-primary z-[100]"
    />
  )
}
