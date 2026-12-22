import { cmsOrigin } from './media'

export type ContactState = {
  status: 'idle' | 'success' | 'error'
  message?: string
  name?: string
  errors?: Partial<Record<'name' | 'email' | 'message', string>>
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/**
 * Validates the enquiry, then sends it to the API, which saves it in the CMS
 * Messages inbox and emails the team.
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

  try {
    const response = await fetch(`${cmsOrigin}/api/contact`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        name,
        email,
        phone: String(formData.get('phone') ?? '').trim(),
        company: String(formData.get('company') ?? '').trim(),
        service: String(formData.get('service') ?? '').trim(),
        message,
        website: String(formData.get('website') ?? ''),
      }),
    })
    const data = (await response.json().catch(() => ({}))) as { error?: string }
    if (!response.ok) {
      return { status: 'error', message: data.error || 'We could not send your message. Please try again.' }
    }
    return { status: 'success', name: name.split(' ')[0] }
  } catch {
    return { status: 'error', message: 'We could not reach the server. Check your connection and try again.' }
  }
}
