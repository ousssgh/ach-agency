import { z } from 'zod'

export const contactSchema = z.object({
  nom: z.string().min(2, 'Le nom est requis (min. 2 caractères)'),
  email: z.string().email('Adresse email invalide'),
  telephone: z.string().min(10, 'Numéro de téléphone invalide'),
  comment: z.string().optional(),
  typeEtablissement: z.string().optional(),
  prestations: z.string().min(1, 'Veuillez sélectionner une prestation'),
  budget: z.string().optional(),
  attentes: z.string().max(500).optional(),
  messages: z.string().max(1000).optional(),
})

export type ContactFormData = z.infer<typeof contactSchema>
