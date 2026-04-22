'use client'

import type { ReactNode } from 'react'
import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from '@/lib/gsap'

interface AnimatedHeadingProps {
  children: ReactNode
  className?: string
  delay?: number
}

export default function AnimatedHeading({ children, className = '', delay = 0 }: AnimatedHeadingProps) {
  const ref = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    gsap.from(ref.current, {
      opacity: 0,
      y: 32,
      duration: 0.7,
      delay,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: ref.current,
        start: 'top 95%',
        toggleActions: 'play none none none',
      },
    })
  }, { scope: ref, dependencies: [delay] })

  return <div ref={ref} className={className}>{children}</div>
}
