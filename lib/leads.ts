/**
 * Contact form -> Najjar Radar lead API (POST /api/leads on the radar, CORS by Origin).
 * If the radar cannot be reached, the visitor's email app opens with the same text,
 * so an inquiry is never lost.
 */
const LEADS_API = 'https://radar.mohammadnajjar.com/api/leads'
const FALLBACK_EMAIL = 'mohammadnajjamgl@gmail.com'

/** Hidden field: people leave it empty, bots fill it (the API ignores those). */
export const HONEYPOT = 'website'

export type LeadResult = 'sent' | 'mail'

function field(form: HTMLFormElement, name: string): string {
  const el = form.elements.namedItem(name) as HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement | null
  return (el?.value ?? '').trim()
}

/** Collects the form, sends it to the radar, falls back to a prefilled email. */
export async function submitLead(form: HTMLFormElement, language: 'ar' | 'en'): Promise<LeadResult> {
  const extras = [
    ['Service', field(form, 'service')],
    ['Budget', field(form, 'budget')],
    ['Timeline', field(form, 'timeline')],
  ].filter(([, v]) => v)
  const message = [field(form, 'message'), extras.map(([k, v]) => `${k}: ${v}`).join('\n')].filter(Boolean).join('\n\n')
  const params = new URLSearchParams(window.location.search)
  const body = {
    name: field(form, 'name'),
    email: field(form, 'email'),
    phone: field(form, 'phone') || undefined,
    company: field(form, 'company') || undefined,
    message: message || '-',
    page_url: window.location.href.split('#')[0],
    language,
    utm_source: params.get('utm_source') || undefined,
    utm_medium: params.get('utm_medium') || undefined,
    utm_campaign: params.get('utm_campaign') || undefined,
    [HONEYPOT]: field(form, HONEYPOT),
  }

  try {
    const res = await fetch(LEADS_API, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(15000),
    })
    if (res.ok) {
      const gtag = (window as unknown as { gtag?: (...a: unknown[]) => void }).gtag
      gtag?.('event', 'generate_lead', { method: 'contact_form' })
      return 'sent'
    }
  } catch {
    // network error or radar down: fall through to email
  }
  const subject = encodeURIComponent(`Project inquiry from ${body.name || 'website'}`)
  const text = encodeURIComponent(`${message}\n\n${body.name}\n${body.email}${body.company ? `\n${body.company}` : ''}`)
  window.location.href = `mailto:${FALLBACK_EMAIL}?subject=${subject}&body=${text}`
  return 'mail'
}
