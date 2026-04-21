import AnimatedHeading from '@/components/ui/AnimatedHeading'
import Button from '@/components/ui/Button'

export default function AboutCTA() {
  return (
    <section className="bg-primary text-white py-20 px-6 text-center">
      <AnimatedHeading>
        <p className="font-headline italic text-cream text-lg mb-2">Prêt à faire passer</p>
        <h2 className="font-headline text-3xl md:text-4xl font-bold uppercase tracking-wider mb-2">
          votre{' '}
          <span className="italic font-normal text-cream">marque</span>{' '}
          au niveau supérieur ?
        </h2>
        <p className="font-body text-sm text-white/70 max-w-md mx-auto mt-4 mb-10 leading-relaxed">
          L&apos;équipe d&apos;ACH Agency est disponible pour construire ensemble votre stratégie
          marketing performante.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button href="/services" variant="outline-light">Découvrir nos services</Button>
          <Button href="/contact" variant="outline-light">Nous contacter</Button>
        </div>
      </AnimatedHeading>
    </section>
  )
}
