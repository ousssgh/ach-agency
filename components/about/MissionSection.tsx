import AnimatedHeading from '@/components/ui/AnimatedHeading'

export default function MissionSection() {
  return (
    <section className="bg-cream py-24 px-6 md:px-16">
      <div className="max-w-4xl mx-auto text-center">
        <AnimatedHeading>
          <p className="font-headline italic text-primary text-sm mb-4">Notre Mission</p>
          <blockquote className="font-headline text-2xl md:text-4xl text-charcoal leading-snug">
            &ldquo;Élever les marques au-delà de l&apos;ordinaire, en transformant chaque initiative
            numérique en un{' '}
            <span className="italic">moment de prix absolu.</span>&rdquo;
          </blockquote>
        </AnimatedHeading>
      </div>
    </section>
  )
}
