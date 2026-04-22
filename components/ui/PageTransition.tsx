'use client'

import type { ReactNode } from 'react'
import { useRef, useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { gsap } from '@/lib/gsap'

export default function PageTransition({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const pathname = usePathname()

  useEffect(() => {
    const el = ref.current
    if (!el) return
    gsap.fromTo(el, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.35, ease: 'power1.inOut' })
  }, [pathname])

  return <div ref={ref}>{children}</div>
}
