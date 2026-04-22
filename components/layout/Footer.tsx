import Link from 'next/link'

const navLinks = [
  { href: '/', label: 'Accueil' },
  { href: '/a-propos', label: "L'Agence" },
  { href: '/services', label: 'Expertises' },
  { href: '#', label: 'Journal' },
  { href: '/contact', label: 'Contact' },
  { href: '/contact', label: 'Démarrer un projet' },
]

const socialLinks = [
  { href: '#', label: 'Instagram' },
  { href: '#', label: 'LinkedIn' },
]

const contactItems = ['Email', 'Téléphone', 'Adresse', 'Horaires']

export default function Footer() {
  return (
    <footer className="bg-charcoal text-white pt-16 pb-10 px-8 md:px-16">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">

        {/* Logo column */}
        <div className="md:col-span-1 flex flex-col items-start">
          <Link href="/" className="flex flex-col items-center mb-3">
            <span
              className="font-headline italic text-white leading-none"
              style={{ fontSize: '72px', fontWeight: 400, lineHeight: 1 }}
            >
              a
            </span>
            <span className="font-headline text-sm font-bold tracking-widest text-white mt-1 uppercase">
              ACH AGENCY
            </span>
          </Link>
        </div>

        {/* Navigation Rapide */}
        <div>
          <p className="font-body font-bold text-white text-sm mb-5">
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

        {/* Réseaux Sociaux */}
        <div>
          <p className="font-body font-bold text-white text-sm mb-5">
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

        {/* Contact */}
        <div>
          <p className="font-body font-bold text-white text-sm mb-5">Contact</p>
          <ul className="flex flex-col gap-2 text-sm text-white/70 font-body">
            {contactItems.map(item => <li key={item}>{item}</li>)}
          </ul>
        </div>

      </div>

      <div className="max-w-6xl mx-auto mt-12 pt-6 border-t border-white/10 text-center text-xs text-white/30 font-body tracking-wider">
        © {new Date().getFullYear()} ACH Agency. Tous droits réservés.
      </div>
    </footer>
  )
}
