import createMiddleware from 'next-intl/middleware'
import type { NextRequest } from 'next/server'
import { appConfig } from '@/config/app.config'
import { routing } from '@/lib/i18n/routing'

const intl = createMiddleware(routing)

const INTERNAL = /^(localhost|127\.0\.0\.1|0\.0\.0\.0|\[::1\])$/i

/** Public origin for redirects: never the proxy's internal address. */
function publicOrigin(request: NextRequest, candidate: URL): string {
  if (!INTERNAL.test(candidate.hostname)) {
    // Behind the TLS-terminating proxy Next sees http; keep the scheme the visitor used.
    const proto = request.headers.get('x-forwarded-proto')?.split(',')[0].trim() || candidate.protocol.replace(':', '')
    return `${proto}://${candidate.host}`
  }
  const forwardedHost = request.headers.get('x-forwarded-host')?.split(',')[0].trim()
  return forwardedHost && !INTERNAL.test(forwardedHost.split(':')[0])
    ? `https://${forwardedHost}`
    : appConfig.site.url
}

/** English is the default locale and lives without a prefix: /en and /en/<path> are duplicates. */
const EN_PREFIX = /^\/en(?=\/|$)/

/**
 * The site runs behind a reverse proxy (OpenLiteSpeed -> next start on 127.0.0.1). If the proxy hands
 * Next its own address as the Host, next-intl's locale redirects would send visitors to
 * http://localhost:<port>/... . Such a redirect is rebuilt on the public origin: the forwarded host
 * when the proxy sends one, otherwise the site's configured URL.
 */
export default function middleware(request: NextRequest) {
  // /en, /en/ and /en/<path>/ -> /<path>/ in one permanent hop (next-intl alone answers 307).
  const requested = new URL(request.url)
  if (EN_PREFIX.test(requested.pathname)) {
    let path = requested.pathname.replace(EN_PREFIX, '') || '/'
    if (!path.endsWith('/')) path += '/'
    const location = new URL(`${path}${requested.search}`, publicOrigin(request, requested))
    return new Response(null, { status: 301, headers: { location: location.toString() } })
  }
  // Replaces Next's built-in trailingSlash redirect (skipTrailingSlashRedirect in next.config).
  if (!requested.pathname.endsWith('/')) {
    const location = new URL(`${requested.pathname}/${requested.search}`, publicOrigin(request, requested))
    return new Response(null, { status: 308, headers: { location: location.toString() } })
  }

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

  const fixed = new URL(`${target.pathname}${target.search}${target.hash}`, publicOrigin(request, target))

  return new Response(null, { status: response.status, headers: { ...Object.fromEntries(response.headers), location: fixed.toString() } })
}

export const config = {
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)'],
}
