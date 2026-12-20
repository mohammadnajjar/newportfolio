import type { Metadata } from 'next'
import { appConfig } from '@/config/app.config'
import { routing } from '@/lib/i18n/routing'
import { staticPageDates } from '@/lib/git-dates'

const OG_IMAGE = { url: '/og-card.png', width: 1200, height: 630, alt: appConfig.site.name }

/** Longest <title> search results show in full. */
export const TITLE_MAX = 60

/** Locale-aware path: '' or '/ar' prefix, always with a trailing slash. */
export function localePath(locale: string, path: string): string {
  const clean = path.replace(/^\/+|\/+$/g, '')
  const suffix = clean ? `/${clean}/` : '/'
  return locale === routing.defaultLocale ? suffix : `/${locale}${suffix}`
}

export function absoluteUrl(locale: string, path: string): string {
  return `${appConfig.site.url}${localePath(locale, path)}`
}

/** hreflang map for one logical page, used by metadata and the sitemap. */
export function languageAlternates(path: string, absolute = false): Record<string, string> {
  const build = absolute ? absoluteUrl : localePath
  const languages: Record<string, string> = {}
  for (const locale of routing.locales) languages[locale] = build(locale, path)
  languages['x-default'] = build(routing.defaultLocale, path)
  return languages
}

interface PageMetaInput {
  locale: string
  /** Path without locale prefix, e.g. '' for home or 'projects/damin'. */
  path: string
  title?: string
  description?: string
  type?: 'website' | 'article'
  publishedTime?: string
  modifiedTime?: string
  /** Page-specific share image (path under /public, 16:9 or wider); defaults to the site card. */
  image?: { url: string; width: number; height: number; alt: string }
  /** Set when the title already contains the author name (skips the template). */
  absoluteTitle?: boolean
}

export function buildMetadata({
  locale,
  path,
  title,
  description,
  type = 'website',
  publishedTime,
  modifiedTime,
  absoluteTitle = false,
  image,
}: PageMetaInput): Metadata {
  const url = localePath(locale, path)
  // Same suffix as the title template in app/[locale]/layout.tsx. A title that would pass 60 characters
  // with it goes out without it, so search results do not cut the keyword-bearing part.
  const suffix = locale === 'ar' ? ' | محمد نجار' : ` | ${appConfig.author.name}`
  const absolute = absoluteTitle || (!!title && title.length + suffix.length > TITLE_MAX)
  const ogTitle = title ? (absolute ? title : `${title}${suffix}`) : appConfig.site.title

  return {
    ...(title ? { title: absolute ? { absolute: title } : title } : {}),
    ...(description ? { description } : {}),
    alternates: {
      canonical: url,
      languages: languageAlternates(path),
      types: { 'application/atom+xml': '/feed.xml' },
    },
    openGraph: {
      type,
      url,
      siteName: appConfig.site.name,
      title: ogTitle,
      ...(description ? { description } : {}),
      locale: locale === 'ar' ? 'ar_AE' : 'en_US',
      alternateLocale: locale === 'ar' ? ['en_US'] : ['ar_AE'],
      images: [image ?? OG_IMAGE],
      ...(type === 'article' && publishedTime
        ? { publishedTime, ...(modifiedTime ? { modifiedTime } : {}), authors: [`${appConfig.site.url}/`] }
        : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title: ogTitle,
      ...(description ? { description } : {}),
      images: [(image ?? OG_IMAGE).url],
    },
  }
}

/** '14 Apr 2026' -> '2026-04-14'. Returns undefined when unparsable. */
export function toIsoDate(date: string): string | undefined {
  const parsed = new Date(`${date} UTC`)
  return Number.isNaN(parsed.getTime()) ? undefined : parsed.toISOString().slice(0, 10)
}

export function personJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${appConfig.site.url}/#person`,
    name: appConfig.author.name,
    alternateName: ['محمد نجار', 'محمد النجار', 'Mohammad Al Najjar', 'Mohammed Najjar', 'Mohamad Najjar'],
    description: 'Mohammad Najjar (محمد نجار) is a Solution Architect and Technical Lead based in Dubai, UAE. He designs enterprise integrations, SaaS, ERP and AI agent systems for companies across the GCC, with 120+ production projects shipped and an 11-engineer team led.',
    jobTitle: appConfig.author.role,
    knowsAbout: ['Solution Architecture', 'Enterprise Integration', 'SAP S/4HANA Integration', 'UnifyApps', 'AI Agents', 'Laravel', 'Multi-tenant SaaS', 'ZATCA E-Invoicing', 'UAE E-Invoicing', 'ERP', 'CRM', 'Flutter', 'React'],
    knowsLanguage: ['ar', 'en'],
    worksFor: { '@type': 'Organization', name: 'Easy Data Integration' },
    homeLocation: { '@type': 'Place', name: 'Dubai, United Arab Emirates' },
    url: `${appConfig.site.url}/`,
    image: `${appConfig.site.url}/avatar.png`,
    email: `mailto:${appConfig.contact.email}`,
    address: { '@type': 'PostalAddress', addressLocality: 'Dubai', addressCountry: 'AE' },
    sameAs: SAME_AS,
  }
}

/** The real public profiles behind the site, shared by Person and Organization. */
const SAME_AS = [
  'https://github.com/mohammadnajjar',
  appConfig.contact.linkedin,
  'https://web-development.ae/',
  'https://dev.to/mohammad_najjar_5ad5cbc78',
  'https://t.me/MGLNaJ',
  'https://www.facebook.com/mglnaj',
]

export const ORGANIZATION_ID = `${appConfig.site.url}/#organization`
/** 512x512 PNG of the MN brand mark (rendered from app/icon.svg). */
export const LOGO_URL = `${appConfig.site.url}/logo.png`

/** The consulting practice behind the site: Mohammad Najjar's own business, founded and run by him. */
export function organizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': ['Organization', 'ProfessionalService'],
    '@id': ORGANIZATION_ID,
    name: appConfig.site.name,
    alternateName: 'محمد نجار',
    description: appConfig.site.description,
    url: `${appConfig.site.url}/`,
    logo: { '@type': 'ImageObject', '@id': `${appConfig.site.url}/#logo`, url: LOGO_URL, contentUrl: LOGO_URL, width: 512, height: 512, caption: appConfig.site.name },
    image: `${appConfig.site.url}/og-card.png`,
    email: appConfig.contact.email,
    telephone: appConfig.contact.whatsapp,
    address: { '@type': 'PostalAddress', addressLocality: 'Dubai', addressCountry: 'AE' },
    areaServed: [{ '@type': 'City', name: 'Dubai' }, { '@type': 'Country', name: 'United Arab Emirates' }],
    founder: { '@id': `${appConfig.site.url}/#person` },
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'sales',
      email: appConfig.contact.email,
      telephone: appConfig.contact.whatsapp,
      url: `${appConfig.site.url}/contact/`,
      areaServed: 'AE',
      availableLanguage: ['en', 'ar'],
    },
    sameAs: SAME_AS,
  }
}

/**
 * WebPage node with honest dates (git history of the files that render the page) for pages
 * that have no other page-level node. `type` may be a WebPage subtype such as CollectionPage.
 */
export function webPageJsonLd(locale: string, path: string, name: string, description?: string, type = 'WebPage') {
  const url = absoluteUrl(locale, path)
  return {
    '@context': 'https://schema.org',
    '@type': type,
    '@id': `${url}#webpage`,
    url,
    name,
    ...(description ? { description } : {}),
    inLanguage: locale,
    isPartOf: { '@id': `${appConfig.site.url}/#website` },
    about: { '@id': `${appConfig.site.url}/#person` },
    ...staticPageDates(path),
  }
}

export function websiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${appConfig.site.url}/#website`,
    url: `${appConfig.site.url}/`,
    name: appConfig.site.name,
    inLanguage: [...routing.locales],
    publisher: { '@id': `${appConfig.site.url}/#person` },
  }
}

export const PERSON_ID = `${appConfig.site.url}/#person`

/** Author reference used by BlogPosting and other page-level schema. */
export function personRef() {
  return { '@type': 'Person', '@id': PERSON_ID, name: appConfig.author.name, url: `${appConfig.site.url}/` }
}

/** BreadcrumbList from [name, path] pairs (paths without locale prefix, '' = home). */
export function breadcrumbJsonLd(locale: string, items: Array<[string, string]>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map(([name, path], i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name,
      item: absoluteUrl(locale, path),
    })),
  }
}

export function JsonLd({ data: input }: { data: object | object[] }) {
  // Several nodes go out as one @graph, not a bare top-level array (which some validators skip).
  const data = Array.isArray(input)
    ? {
        '@context': 'https://schema.org',
        '@graph': input.map(node => {
          const { '@context': _context, ...rest } = node as Record<string, unknown>
          return rest
        }),
      }
    : input
  return (
    <script
      type="application/ld+json"
      // JSON.stringify escaping '<' prevents a stray '</script>' in content from closing the tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  )
}

export interface ServicePackage {
  slug: string
  title: string
  desc: string
  /** Display price, e.g. '$1,200' (shown on the page as "Starting at $1,200"). */
  price: string
}

/**
 * The fixed-price service packages, each as two linked nodes: a Service (who provides it, where)
 * and a standalone Product (@type exactly "Product", which is what Google and Ahrefs look for)
 * carrying the "starting at" price shown on the page as its Offer. A package without a shown
 * price gets only its Service node. No ratings, reviews or other fields the page does not state.
 */
export function servicePackagesJsonLd(locale: string, packages: ServicePackage[]) {
  const servicesUrl = absoluteUrl(locale, 'services')
  const image = `${appConfig.site.url}/og-card.png`
  return packages.flatMap(pkg => {
    const amount = Number(pkg.price.replace(/[^0-9.]/g, ''))
    const priced = pkg.price.trim().startsWith('$') && amount > 0
    const serviceId = `${servicesUrl}#service-${pkg.slug}`
    const productId = `${servicesUrl}#product-${pkg.slug}`
    const service = {
      '@context': 'https://schema.org',
      '@type': 'Service',
      '@id': serviceId,
      name: pkg.title,
      description: pkg.desc,
      image,
      url: servicesUrl,
      provider: { '@id': ORGANIZATION_ID },
      areaServed: { '@type': 'Country', name: 'United Arab Emirates' },
      ...(priced ? { isRelatedTo: { '@id': productId } } : {}),
    }
    if (!priced) return [service]
    const product = {
      '@context': 'https://schema.org',
      '@type': 'Product',
      '@id': productId,
      name: pkg.title,
      description: pkg.desc,
      image,
      url: servicesUrl,
      brand: { '@type': 'Brand', name: appConfig.author.name },
      category: 'Software development service',
      isRelatedTo: { '@id': serviceId },
      offers: {
        '@type': 'Offer',
        price: amount,
        priceCurrency: 'USD',
        priceSpecification: { '@type': 'PriceSpecification', minPrice: amount, priceCurrency: 'USD' },
        availability: 'https://schema.org/InStock',
        url: servicesUrl,
        seller: { '@id': ORGANIZATION_ID },
      },
    }
    return [service, product]
  })
}
