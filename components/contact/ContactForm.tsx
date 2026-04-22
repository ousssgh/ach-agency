'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import { contactSchema, type ContactFormData } from '@/lib/validations/contact'
import { submitContact } from '@/app/actions/contact'
import FormField, { inputClass, selectOptions } from './FormField'

function SelectField({ label, name, options, register, error }: {
  label: string
  name: keyof typeof selectOptions
  options: string[]
  register: ReturnType<typeof useForm<ContactFormData>>['register']
  error?: string
}) {
  return (
    <FormField label={label} error={error}>
      <select {...register(name)} className={inputClass}>
        <option value="">Sélectionner</option>
        {options.map(o => <option key={o} value={o}>{o}</option>)}
      </select>
    </FormField>
  )
}

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false)
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<ContactFormData>({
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
        <p className="font-body text-sm text-charcoal-light">Nous vous recontacterons dans les 24h.</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <FormField label="Nom & Prénom" error={errors.nom?.message}>
          <input {...register('nom')} placeholder="Votre nom complet" className={inputClass} />
        </FormField>
        <FormField label="Email" error={errors.email?.message}>
          <input {...register('email')} type="email" placeholder="votre@email.com" className={inputClass} />
        </FormField>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <FormField label="Téléphone" error={errors.telephone?.message}>
          <input {...register('telephone')} placeholder="+33 6 00 00 00 00" className={inputClass} />
        </FormField>
        <SelectField label="Comment nous avez-vous connu ?" name="comment" options={selectOptions.comment} register={register} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <SelectField label="Type d'établissement" name="typeEtablissement" options={selectOptions.typeEtablissement} register={register} />
        <SelectField label="Les prestations souhaitées *" name="prestations" options={selectOptions.prestations} register={register} error={errors.prestations?.message} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <SelectField label="Budget" name="budget" options={selectOptions.budget} register={register} />
        <FormField label="Vos attentes et objectifs">
          <input {...register('attentes')} placeholder="Vos objectifs principaux..." className={inputClass} />
        </FormField>
      </div>

      <FormField label="Messages">
        <textarea {...register('messages')} rows={4} placeholder="Dites-nous en plus sur votre projet..." className={`${inputClass} resize-none`} />
      </FormField>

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
