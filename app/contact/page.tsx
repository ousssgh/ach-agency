import type { Metadata } from 'next'
import ContactForm from '@/components/contact/ContactForm'

export const metadata: Metadata = {
  title: 'Contact — ACH Agency',
  description:
    'Prenez rendez-vous avec nos experts marketing pour discuter de votre projet.',
}

export default function ContactPage() {
  return (
    <section className="min-h-screen bg-cream py-24 px-6 md:px-16">
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
        <div className="md:sticky md:top-32">
          <p className="font-body text-xs tracking-widest uppercase text-primary mb-4">
            Contact
          </p>
          <h1 className="font-headline text-3xl md:text-4xl font-bold text-charcoal uppercase tracking-wider leading-tight mb-6">
            PRENEZ UN RENDEZ-VOUS AVEC NOS EXPERTS
          </h1>
          <p className="font-body text-sm text-charcoal-light leading-relaxed mb-8">
            Planifiez un échange avec notre équipe pour discuter de vos besoins, analyser votre
            projet et définir la meilleure stratégie — un premier rendez-vous simple, rapide et
            sans engagement.
          </p>
          <div className="aspect-[4/5] bg-charcoal-light overflow-hidden">
            <div
              className="w-full h-full bg-cover bg-center"
              style={{ backgroundImage: 'url(/images/contact-editorial.jpg)' }}
            />
          </div>
        </div>

        <div>
          <ContactForm />
        </div>
      </div>
    </section>
  )
}
