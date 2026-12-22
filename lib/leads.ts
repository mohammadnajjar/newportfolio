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

/** Session key written by the small script in the layout when a visit lands with utm_* values. */
export const UTM_KEY = 'najjar_utm'
const UTM_NAMES = ['utm_source', 'utm_medium', 'utm_campaign'] as const
/** The radar accepts only these characters in a utm value; anything else would make it refuse the whole request. */
const UTM_OK = /^[A-Za-z0-9_.-]{1,100}$/

/** utm_* of this page (if it has any), else the ones kept for this session when the visitor landed on another page. */
function currentUtm(): Partial<Record<(typeof UTM_NAMES)[number], string>> {
  const out: Partial<Record<(typeof UTM_NAMES)[number], string>> = {}
  let kept: Record<string, unknown> = {}
  try {
    kept = JSON.parse(window.sessionStorage.getItem(UTM_KEY) || '{}') || {}
  } catch {
    // storage blocked: only this page's own values are used
  }
  const params = new URLSearchParams(window.location.search)
  const fromUrl = UTM_NAMES.some(n => params.get(n))
  for (const n of UTM_NAMES) {
    const v = fromUrl ? params.get(n) : kept[n]
    if (typeof v === 'string' && UTM_OK.test(v)) out[n] = v
  }
  return out
}

/** Collects the form, sends it to the radar, falls back to a prefilled email. */
export async function submitLead(form: HTMLFormElement, language: 'ar' | 'en'): Promise<LeadResult> {
  const extras = [
    ['Service', field(form, 'service')],
    ['Budget', field(form, 'budget')],
    ['Timeline', field(form, 'timeline')],
  ].filter(([, v]) => v)
  const message = [field(form, 'message'), extras.map(([k, v]) => `${k}: ${v}`).join('\n')].filter(Boolean).join('\n\n')
  const utm = currentUtm()
  const body = {
    name: field(form, 'name'),
    email: field(form, 'email'),
    phone: field(form, 'phone') || undefined,
    company: field(form, 'company') || undefined,
    message: message || '-',
    page_url: window.location.href.split('#')[0],
    language,
    utm_source: utm.utm_source,
    utm_medium: utm.utm_medium,
    utm_campaign: utm.utm_campaign,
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
