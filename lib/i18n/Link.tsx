'use client'

import NextLink from 'next/link'
import { useLocale } from 'next-intl'
import { forwardRef, type ComponentProps, type MouseEvent } from 'react'
import { routing } from './routing'

type Href = string | { pathname?: string; query?: Record<string, string>; hash?: string }

/**
 * Locale prefix plus a trailing slash, the exact form of the canonical and sitemap URLs.
 * next-intl's Link writes '/ar/blog' and '/ar' (no slash), which the middleware answers with a 308,
 * so crawlers saw every internal link as a redirect and every sitemap URL as an orphan.
 */
export function localizeHref(locale: string, href: Href): string {
  let path: string
  let tail = ''
  if (typeof href === 'string') {
    if (!href.startsWith('/') || href.startsWith('//')) return href
    const cut = href.search(/[?#]/)
    path = cut === -1 ? href : href.slice(0, cut)
    tail = cut === -1 ? '' : href.slice(cut)
  } else {
    path = href.pathname ?? '/'
    const qs = href.query ? new URLSearchParams(href.query).toString() : ''
    tail = `${qs ? `?${qs}` : ''}${href.hash ? `#${href.hash.replace(/^#/, '')}` : ''}`
  }
  const last = path.split('/').pop() ?? ''
  if (!path.endsWith('/') && !last.includes('.')) path += '/'
  const prefix = locale === routing.defaultLocale ? '' : `/${locale}`
  return `${prefix}${path}${tail}`
}

type Props = Omit<ComponentProps<typeof NextLink>, 'href' | 'locale'> & { href: Href; locale?: string }

/** Drop-in for next-intl's Link: same props, slash-terminated hrefs. */
export const Link = forwardRef<HTMLAnchorElement, Props>(function Link({ href, locale, onClick, ...rest }, ref) {
  const current = useLocale()
  const target = locale ?? current
  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    // Same as next-intl: remember the chosen language, or the middleware sends the visitor back.
    if (target !== current) document.cookie = `NEXT_LOCALE=${target};path=/;max-age=31536000;samesite=lax`
    onClick?.(e)
  }
  return <NextLink ref={ref} href={localizeHref(target, href)} onClick={handleClick} {...rest} />
})
