import Link from 'next/link'
import type { ReactNode } from 'react'

type Variant = 'primary' | 'outline' | 'outline-light'

interface ButtonProps {
  href?: string
  onClick?: () => void
  variant?: Variant
  children: ReactNode
  className?: string
}

const variants: Record<Variant, string> = {
  primary: 'bg-primary text-white hover:bg-primary-dark border border-primary hover:border-primary-dark',
  outline: 'bg-transparent text-charcoal border border-charcoal hover:bg-charcoal hover:text-white',
  'outline-light': 'bg-transparent text-white border border-white hover:bg-white hover:text-charcoal',
}

export default function Button({ href, onClick, variant = 'primary', children, className = '' }: ButtonProps) {
  const base = `inline-flex items-center justify-center px-7 py-3 text-xs font-body font-semibold tracking-widest uppercase transition-all duration-300 ${variants[variant]} ${className}`

  if (href) return <Link href={href} className={base}>{children}</Link>
  return <button onClick={onClick} className={base}>{children}</button>
}
