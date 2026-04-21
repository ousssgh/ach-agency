'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'

const links = [
  { href: '/', label: 'ACCUEIL' },
  { href: '/a-propos', label: 'À PROPOS' },
  { href: '/services', label: 'SERVICES' },
  { href: '/contact', label: 'CONTACT' },
]

export default function Navbar() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-5 bg-cream/95 backdrop-blur-sm border-b border-cream-dark">
      <div className="w-24" />

      <Link href="/" className="absolute left-1/2 -translate-x-1/2">
        <span className="font-headline text-xl font-bold tracking-widest text-charcoal">
          ACH AGENCY
        </span>
      </Link>

      <ul className="hidden md:flex gap-8 text-xs font-body font-semibold tracking-widest">
        {links.map(({ href, label }) => (
          <li key={href}>
            <Link
              href={href}
              className={`transition-colors hover:text-primary ${
                pathname === href ? 'text-primary border-b border-primary pb-0.5' : 'text-charcoal'
              }`}
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>

      <button
        className="md:hidden flex flex-col gap-1.5"
        onClick={() => setOpen(!open)}
        aria-label="Toggle menu"
      >
        <span className="w-6 h-px bg-charcoal block" />
        <span className="w-6 h-px bg-charcoal block" />
        <span className="w-4 h-px bg-charcoal block ml-auto" />
      </button>

      {open && (
        <div className="absolute top-full left-0 right-0 bg-cream border-b border-cream-dark py-6 px-8 flex flex-col gap-4 md:hidden">
          {links.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className="text-xs font-semibold tracking-widest text-charcoal hover:text-primary"
            >
              {label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  )
}
