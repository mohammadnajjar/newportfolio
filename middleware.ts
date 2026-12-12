import createMiddleware from 'next-intl/middleware'
import type { NextRequest } from 'next/server'
import { appConfig } from '@/config/app.config'
import { routing } from '@/lib/i18n/routing'

const intl = createMiddleware(routing)

const INTERNAL = /^(localhost|127\.0\.0\.1|0\.0\.0\.0|\[::1\])$/i

/**
 * The site runs behind a reverse proxy (OpenLiteSpeed -> next start on 127.0.0.1). If the proxy hands
 * Next its own address as the Host, next-intl's locale redirects would send visitors to
 * http://localhost:<port>/... . Such a redirect is rebuilt on the public origin: the forwarded host
 * when the proxy sends one, otherwise the site's configured URL.
 */
export default function middleware(request: NextRequest) {
  const response = intl(request)
  const location = response.headers.get('location')
  if (!location) return response

  let target: URL
  try {
    target = new URL(location, request.url)
  } catch {
    return response
  }
  if (!INTERNAL.test(target.hostname)) return response

  const forwardedHost = request.headers.get('x-forwarded-host')?.split(',')[0].trim()
  const origin = forwardedHost && !INTERNAL.test(forwardedHost.split(':')[0])
    ? `https://${forwardedHost}`
    : appConfig.site.url
  const fixed = new URL(`${target.pathname}${target.search}${target.hash}`, origin)

  return new Response(null, { status: response.status, headers: { ...Object.fromEntries(response.headers), location: fixed.toString() } })
}

export const config = {
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)'],
}
