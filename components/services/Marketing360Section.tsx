import AnimatedHeading from '@/components/ui/AnimatedHeading'
import Button from '@/components/ui/Button'

export default function Marketing360Section() {
  return (
    <section className="bg-cream py-20 px-6 md:px-16">
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        <AnimatedHeading>
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-charcoal leading-tight">
            Marketing 360°{' '}
            <span className="uppercase tracking-wider">QUI FAIT</span>
            <br />
            <span className="uppercase tracking-wider">GRANDIR VOTRE </span>
            <span className="italic font-normal text-primary">marque</span>
          </h2>
        </AnimatedHeading>

        <div>
          <p className="font-body text-sm text-charcoal-light leading-relaxed mb-4">
            ACH Agency est une agence de marketing 360° spécialisée dans la création de stratégies
            complètes, performantes et sur mesure.
          </p>
          <p className="font-body text-sm text-charcoal-light leading-relaxed mb-8">
            Nous accompagnons les marques, startups et entreprises dans leur croissance grâce
            à une approche globale : stratégie, identité, digital et performance.
          </p>
          <Button href="/contact">Nous contacter</Button>
        </div>
      </div>
    </section>
  )
}
