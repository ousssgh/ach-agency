'use client'

import type { ReactNode } from 'react'
import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from '@/lib/gsap'

interface AnimatedHeadingProps {
  children: ReactNode
  className?: string
}

export default function AnimatedHeading({ children, className = '' }: AnimatedHeadingProps) {
  const ref = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    gsap.from(ref.current, {
      opacity: 0,
      y: 32,
      ease: 'none',
      scrollTrigger: {
        trigger: ref.current,
        start: 'top 90%',
        end: 'top 55%',
        scrub: 1,
      },
    })
  }, { scope: ref })

  return <div ref={ref} className={className}>{children}</div>
}
