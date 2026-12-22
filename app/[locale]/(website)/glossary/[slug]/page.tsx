import { notFound } from 'next/navigation'
import { setRequestLocale } from 'next-intl/server'
import { Link } from '@/lib/i18n/navigation'
import { SiteTicker, SiteNav, SiteFooter } from '@/modules/common'
import { isolateLatin, isolateLatinHtml } from '@/lib/bidi'
import { getBlogPostBodies } from '@/lib/blog-posts'
import { GLOSSARY_CATEGORY_LABELS, getGlossaryTerm, getGlossaryTerms, glossaryTitle, readGlossaryFiles } from '@/lib/glossary'
import { JsonLd, PERSON_ID, absoluteUrl, breadcrumbJsonLd, buildMetadata, personRef } from '@/lib/seo'
import { appConfig } from '@/config/app.config'
import { IconText } from '@/modules/icons'

interface PageProps {
  params: Promise<{ slug: string; locale: string }>
}

const COPY = {
  en: {
    home: 'Home',
    glossary: 'Glossary',
    back: '← All terms',
    updated: 'Updated',
    aka: 'Also known as',
    relatedTerms: 'Related terms',
    relatedPosts: 'Read more',
    sources: 'Sources',
    ticker: 'GLOSSARY | DEFINITION | EXAMPLE | COMMON MISTAKES',
  },
  ar: {
    home: 'الرئيسية',
    glossary: 'قاموس المصطلحات',
    back: '→ كل المصطلحات',
    updated: 'آخر تحديث',
    aka: 'يُعرف أيضًا باسم',
    relatedTerms: 'مصطلحات ذات صلة',
    relatedPosts: 'اقرأ أكثر',
    sources: 'المصادر',
    ticker: 'قاموس المصطلحات | تعريف | مثال | أخطاء شائعة',
  },
}

export function generateStaticParams() {
  return readGlossaryFiles().map(f => ({ slug: f.slug }))
}

export async function generateMetadata({ params }: PageProps) {
  const { slug, locale } = await params
  const term = getGlossaryTerm(locale, slug)
  if (!term) return {}
  const { title, absolute } = glossaryTitle(locale, term.titleQuestion)
  return buildMetadata({
    locale,
    path: `glossary/${slug}`,
    title,
    description: term.metaDescription,
    absoluteTitle: absolute,
    type: 'article',
    publishedTime: term.published ?? term.updated,
    modifiedTime: term.updated,
  })
}

export default async function GlossaryTermPage({ params }: PageProps) {
  const { slug, locale } = await params
  setRequestLocale(locale)
  const term = getGlossaryTerm(locale, slug)
  if (!term) notFound()
  const l = locale === 'ar' ? 'ar' : 'en'
  const c = COPY[l]

  const allTerms = getGlossaryTerms(locale)
  const relatedTerms = term.relatedTerms
    .map(s => allTerms.find(t => t.slug === s))
    .filter((t): t is NonNullable<typeof t> => !!t)
  const posts = getBlogPostBodies(locale)
  const relatedPosts = term.relatedPosts.map(s => posts[s]).filter((p): p is NonNullable<typeof p> => !!p)

  const termUrl = absoluteUrl(locale, `glossary/${slug}`)
  const termLd = {
    '@context': 'https://schema.org',
    '@type': 'DefinedTerm',
    '@id': `${termUrl}#term`,
    name: term.term,
    ...(term.alternateNames.length ? { alternateName: term.alternateNames } : {}),
    description: term.shortDefinition,
    url: termUrl,
    inDefinedTermSet: {
      '@type': 'DefinedTermSet',
      '@id': `${absoluteUrl(locale, 'glossary')}#termset`,
      name: c.glossary,
      url: absoluteUrl(locale, 'glossary'),
    },
    subjectOf: { '@id': `${termUrl}#article` },
  }
  // The definition page itself is an article about the term; the content files only carry `updated`.
  const articleLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    '@id': `${termUrl}#article`,
    headline: term.titleQuestion,
    description: term.metaDescription,
    inLanguage: locale,
    url: termUrl,
    mainEntityOfPage: termUrl,
    image: `${appConfig.site.url}/og-card.png`,
    datePublished: term.published ?? term.updated,
    dateModified: term.updated,
    author: personRef(),
    publisher: { '@id': PERSON_ID },
    about: { '@id': `${termUrl}#term` },
    ...(term.sources.length ? { citation: term.sources.map(s => s.url) } : {}),
  }
  const breadcrumbLd = breadcrumbJsonLd(locale, [
    [c.home, ''],
    [c.glossary, 'glossary'],
    [term.term, `glossary/${slug}`],
  ])

  // Arabic pages: isolate Latin runs (PINT AE, S/4HANA, MCP) so punctuation stays in place.
  const ar = l === 'ar'
  const bidi = (s: string) => (ar ? isolateLatin(s) : s)

  return (
    <>
      <JsonLd data={[articleLd, termLd, breadcrumbLd]} />
      <SiteTicker items={c.ticker} />
      <SiteNav />

      <section style={{ paddingTop: '40px' }}>
        <div className="container">
          <article className="blog-article">
            <Link href={'/glossary' as never} className="project-back" style={{ marginTop: '24px', display: 'inline-block' }}><IconText text={c.back} /></Link>

            <div className="blog-meta">
              <span className="cat">{GLOSSARY_CATEGORY_LABELS[term.category][l]}</span>
              <span className="dot"></span>
              <span>{c.updated} <time dateTime={term.updated}>{term.updated}</time></span>
            </div>

            <h1>{bidi(term.titleQuestion)}</h1>

            <p className="lead">{bidi(term.shortDefinition)}</p>

            {term.alternateNames.length > 0 && (
              <p style={{ fontSize: '15px', color: 'var(--ink-mute)' }}>
                <strong>{c.aka}:</strong> {bidi(term.alternateNames.join(l === 'ar' ? '، ' : ', '))}
              </p>
            )}

            <div dangerouslySetInnerHTML={{ __html: ar ? isolateLatinHtml(term.body) : term.body }} />

            {slug === 'digital-transformation' && (
              <p>
                <Link href={'/digital-transformation' as never}>
                  {ar ? 'اقرأ الدليل الكامل: التحول الرقمي في الإمارات والسعودية' : 'Read the full guide: digital transformation in the UAE and Saudi Arabia'}
                </Link>
              </p>
            )}

            {relatedTerms.length > 0 && (
              <>
                <h2 id="related-terms">{c.relatedTerms}</h2>
                <ul>
                  {relatedTerms.map(t => (
                    <li key={t.slug}>
                      <Link href={`/glossary/${t.slug}` as never}>{bidi(t.term)}</Link>
                    </li>
                  ))}
                </ul>
              </>
            )}

            {relatedPosts.length > 0 && (
              <>
                <h2 id="read-more">{c.relatedPosts}</h2>
                <ul>
                  {relatedPosts.map(p => (
                    <li key={p.slug}>
                      <Link href={`/blog/${p.slug}` as never}>{bidi(p.title)}</Link>
                    </li>
                  ))}
                </ul>
              </>
            )}

            <div className="blog-sources">
              <h2 id="sources">{c.sources}</h2>
              <ul>
                {term.sources.map(s => (
                  <li key={s.url}>
                    <a href={s.url} target="_blank" rel="noopener noreferrer">{s.title}</a>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </div>
      </section>

      <SiteFooter headline="talk" />
    </>
  )
}
