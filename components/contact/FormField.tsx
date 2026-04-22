import type { ReactNode } from 'react'

const labelClass = 'block text-xs font-body font-semibold tracking-widest uppercase text-charcoal/50 mb-1'

interface FormFieldProps {
  label: string
  error?: string
  children: ReactNode
}

export default function FormField({ label, error, children }: FormFieldProps) {
  return (
    <div>
      <label className={labelClass}>{label}</label>
      {children}
      {error && <p className="text-red-600 text-xs mt-1">{error}</p>}
    </div>
  )
}

export const inputClass =
  'w-full bg-transparent border-b border-charcoal/20 py-3 text-sm font-body text-charcoal placeholder:text-charcoal/40 focus:outline-none focus:border-primary transition-colors'

export const selectOptions = {
  comment: ['Réseaux sociaux', 'Bouche à oreille', 'Google', 'Autre'],
  typeEtablissement: ['Startup', 'PME', 'Grande entreprise', 'Association', 'Autre'],
  prestations: ['Stratégie Marketing', 'Branding & Identité', 'Digital Marketing', 'Accompagnement Global'],
  budget: ['< 1 000€', '1 000€ – 5 000€', '5 000€ – 15 000€', '> 15 000€'],
}
