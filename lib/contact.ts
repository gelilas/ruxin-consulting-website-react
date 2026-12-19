import { cmsOrigin } from './media'

export type ContactState = {
  status: 'idle' | 'success' | 'error'
  message?: string
  name?: string
  /** Pre-filled email the visitor sends from their own mail app (no backend is connected yet). */
  mailto?: string
  errors?: Partial<Record<'name' | 'email' | 'message', string>>
}

import { company } from './content'

const CONTACT_EMAIL = company.email
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/**
 * Validates contact submissions server-side.
 * No delivery backend is connected, so on success it returns a pre-filled mailto link and the
 * UI asks the visitor to send it. Replace this with a real API call (CMS endpoint, Resend, etc.)
 * and drop `mailto` once messages can be delivered and stored server-side.
 */
export async function submitContact(_prev: ContactState, formData: FormData): Promise<ContactState> {
  const name = String(formData.get('name') ?? '').trim().slice(0, 120)
  const email = String(formData.get('email') ?? '').trim().slice(0, 200)
  const message = String(formData.get('message') ?? '').trim().slice(0, 5000)

  const errors: ContactState['errors'] = {}
  if (name.length < 2) errors.name = 'Please enter your name.'
  if (!EMAIL_RE.test(email)) errors.email = 'Please enter a valid email address.'
  if (message.length < 10) errors.message = 'Please tell us a little more (10+ characters).'

  if (Object.keys(errors).length) {
    return { status: 'error', errors, message: 'Please check the highlighted fields.' }
  }

  const phone = String(formData.get('phone') ?? '').trim().slice(0, 60)
  const company = String(formData.get('company') ?? '').trim().slice(0, 160)
  const service = String(formData.get('service') ?? '').trim().slice(0, 80)
  const details = [
    `Name: ${name}`,
    `Email: ${email}`,
    phone && `Phone: ${phone}`,
    company && `Company: ${company}`,
    service && `Service: ${service}`,
  ].filter(Boolean)
  const body = [message, '', ...details].join('\n')
  const subject = `Website enquiry${service ? `: ${service}` : ''}`
  const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  return { status: 'success', name: name.split(' ')[0], mailto }
}
