'use server'

import { contactSchema, type ContactFormData } from '@/lib/validations/contact'

export async function submitContact(data: ContactFormData) {
  const result = contactSchema.safeParse(data)

  if (!result.success) {
    return { success: false, errors: result.error.flatten().fieldErrors }
  }

  console.log('[Contact Form Submission]', result.data)

  return { success: true }
}
