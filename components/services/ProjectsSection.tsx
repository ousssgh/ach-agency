'use client'

import { motion } from 'framer-motion'
import AnimatedHeading from '@/components/ui/AnimatedHeading'

const projects = Array.from({ length: 6 }, (_, i) => i + 1)

export default function ProjectsSection() {
  return (
    <section className="bg-charcoal py-24 px-6 md:px-16">
      <div className="max-w-5xl mx-auto">
        <AnimatedHeading className="mb-12">
          <h2 className="font-headline text-4xl md:text-6xl font-black text-white uppercase tracking-tight">
            Nos Projets
          </h2>
        </AnimatedHeading>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {projects.map((id, i) => (
            <motion.div
              key={id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="aspect-square bg-charcoal-light overflow-hidden group cursor-pointer"
            >
              <div className="w-full h-full bg-white/5 group-hover:bg-white/10 transition-colors duration-300" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
