'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import { contactSchema, type ContactFormData } from '@/lib/validations/contact'
import { submitContact } from '@/app/actions/contact'

const selectOptions = {
  comment: ['Réseaux sociaux', 'Bouche à oreille', 'Google', 'Autre'],
  typeEtablissement: ['Startup', 'PME', 'Grande entreprise', 'Association', 'Autre'],
  prestations: ['Stratégie Marketing', 'Branding & Identité', 'Digital Marketing', 'Accompagnement Global'],
  budget: ['< 1 000€', '1 000€ – 5 000€', '5 000€ – 15 000€', '> 15 000€'],
}

const inputClass =
  'w-full bg-transparent border-b border-charcoal/20 py-3 text-sm font-body text-charcoal placeholder:text-charcoal/40 focus:outline-none focus:border-primary transition-colors'
const labelClass =
  'block text-xs font-body font-semibold tracking-widest uppercase text-charcoal/50 mb-1'

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false)
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  })

  async function onSubmit(data: ContactFormData) {
    const result = await submitContact(data)
    if (result.success) setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="text-center py-16">
        <p className="font-headline text-2xl text-charcoal mb-3">Merci pour votre message !</p>
        <p className="font-body text-sm text-charcoal-light">
          Nous vous recontacterons dans les 24h.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <label className={labelClass}>Nom &amp; Prénom</label>
          <input
            {...register('nom')}
            placeholder="Votre nom complet"
            className={inputClass}
          />
          {errors.nom && (
            <p className="text-red-600 text-xs mt-1">{errors.nom.message}</p>
          )}
        </div>
        <div>
          <label className={labelClass}>Téléphone</label>
          <input
            {...register('telephone')}
            placeholder="+33 6 00 00 00 00"
            className={inputClass}
          />
          {errors.telephone && (
            <p className="text-red-600 text-xs mt-1">{errors.telephone.message}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <label className={labelClass}>Email</label>
          <input
            {...register('email')}
            type="email"
            placeholder="votre@email.com"
            className={inputClass}
          />
          {errors.email && (
            <p className="text-red-600 text-xs mt-1">{errors.email.message}</p>
          )}
        </div>
        <div>
          <label className={labelClass}>Comment nous avez-vous connu ?</label>
          <select {...register('comment')} className={inputClass}>
            <option value="">Sélectionner</option>
            {selectOptions.comment.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <label className={labelClass}>Type d&apos;établissement</label>
          <select {...register('typeEtablissement')} className={inputClass}>
            <option value="">Sélectionner</option>
            {selectOptions.typeEtablissement.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className={labelClass}>Les prestations souhaitées *</label>
          <select {...register('prestations')} className={inputClass}>
            <option value="">Sélectionner</option>
            {selectOptions.prestations.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
          {errors.prestations && (
            <p className="text-red-600 text-xs mt-1">{errors.prestations.message}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <label className={labelClass}>Budget</label>
          <select {...register('budget')} className={inputClass}>
            <option value="">Sélectionner</option>
            {selectOptions.budget.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className={labelClass}>Vos attentes et objectifs</label>
          <input
            {...register('attentes')}
            placeholder="Vos objectifs principaux..."
            className={inputClass}
          />
        </div>
      </div>

      <div>
        <label className={labelClass}>Messages</label>
        <textarea
          {...register('messages')}
          rows={4}
          placeholder="Dites-nous en plus sur votre projet..."
          className={`${inputClass} resize-none`}
        />
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full md:w-auto px-12 py-4 bg-primary text-white text-xs font-body font-semibold tracking-widest uppercase hover:bg-primary-dark transition-colors disabled:opacity-50"
      >
        {isSubmitting ? 'Envoi...' : 'Submit'}
      </button>
    </form>
  )
}
