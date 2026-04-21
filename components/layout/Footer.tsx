import Link from 'next/link'

const navLinks = [
  { href: '/', label: 'Accueil' },
  { href: '/a-propos', label: "L'Agence" },
  { href: '/services', label: 'Expertises' },
  { href: '/contact', label: 'Contact' },
  { href: '/contact', label: 'Démarrer un projet' },
]

const socialLinks = [
  { href: '#', label: 'Instagram' },
  { href: '#', label: 'LinkedIn' },
]

export default function Footer() {
  return (
    <footer className="bg-charcoal text-white pt-16 pb-10 px-8 md:px-16">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="md:col-span-1">
          <Link href="/">
            <span className="font-headline text-lg font-bold tracking-widest">ACH AGENCY</span>
          </Link>
          <p className="mt-2 text-xs text-white/50 font-body tracking-widest uppercase">
            Votre 360° Marketing Partner
          </p>
        </div>

        <div>
          <p className="text-xs tracking-widest uppercase text-white/40 font-body mb-4">
            Navigation Rapide
          </p>
          <ul className="flex flex-col gap-2">
            {navLinks.map(({ href, label }) => (
              <li key={label}>
                <Link href={href} className="text-sm text-white/70 hover:text-white transition-colors font-body">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-xs tracking-widest uppercase text-white/40 font-body mb-4">
            Réseaux Sociaux
          </p>
          <ul className="flex flex-col gap-2">
            {socialLinks.map(({ href, label }) => (
              <li key={label}>
                <a href={href} className="text-sm text-white/70 hover:text-white transition-colors font-body">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-xs tracking-widest uppercase text-white/40 font-body mb-4">Contact</p>
          <ul className="flex flex-col gap-2 text-sm text-white/70 font-body">
            <li>Email</li>
            <li>Téléphone</li>
            <li>Adresse</li>
            <li>Horaires</li>
          </ul>
        </div>
      </div>

      <div className="max-w-6xl mx-auto mt-12 pt-6 border-t border-white/10 text-center text-xs text-white/30 font-body tracking-wider">
        © {new Date().getFullYear()} ACH Agency. Tous droits réservés.
      </div>
    </footer>
  )
}
