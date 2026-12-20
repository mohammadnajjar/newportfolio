import { setRequestLocale } from 'next-intl/server'
import { JsonLd, PERSON_ID, absoluteUrl, breadcrumbJsonLd, buildMetadata, webPageJsonLd } from '@/lib/seo'
import { Link } from '@/lib/i18n/navigation'
import { isolateLatin, isolateLatinHtml } from '@/lib/bidi'
import SiteTicker from '@/modules/common/SiteTicker'
import SiteNav from '@/modules/common/SiteNav'
import SiteFooter from '@/modules/common/SiteFooter'
import FAQAccordion from '@/modules/faq/FAQAccordion'
import RtlTextFixer from '@/modules/tools/RtlTextFixer'
import { RTL_EXAMPLE, rtlFixerCopy } from '@/data/tools/arabic-rtl-text-fixer'
import { Icon } from '@/modules/icons'

interface PageProps {
  params: Promise<{ locale: string }>
}

const PATH = 'tools/arabic-rtl-text-fixer'
const copyFor = (locale: string) => rtlFixerCopy[locale === 'ar' ? 'ar' : 'en']

/** FAQ answers are HTML for the accordion; JSON-LD gets plain text. */
const plain = (html: string) =>
  html.replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&')

export async function generateMetadata({ params }: PageProps) {
  const { locale } = await params
  const c = copyFor(locale)
  return buildMetadata({ locale, path: PATH, title: c.metaTitle, description: c.metaDesc, absoluteTitle: true })
}

export default async function RtlTextFixerPage({ params }: PageProps) {
  const { locale } = await params
  setRequestLocale(locale)
  const ar = locale === 'ar'
  const c = copyFor(locale)
  // Displayed Arabic copy gets the same fix the tool applies; title, meta and JSON-LD stay plain.
  const bidi = (s: string) => (ar ? isolateLatin(s) : s)
  const faqItems = ar ? c.faq.map(f => ({ q: isolateLatin(f.q), a: isolateLatinHtml(f.a) })) : c.faq

  const appLd = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    '@id': `${absoluteUrl(locale, PATH)}#app`,
    name: c.appName,
    url: absoluteUrl(locale, PATH),
    description: c.metaDesc,
    inLanguage: locale,
    applicationCategory: 'DeveloperApplication',
    operatingSystem: 'Any',
    browserRequirements: 'Requires JavaScript. Runs fully in the browser.',
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    author: { '@id': PERSON_ID },
    publisher: { '@id': PERSON_ID },
  }

  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: locale,
    mainEntity: c.faq.map(item => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: plain(item.a) },
    })),
  }

  const crumbs = breadcrumbJsonLd(locale, [
    [c.crumbHome, ''],
    [c.crumbTools, 'tools'],
    [c.crumbName, PATH],
  ])

  return (
    <>
      <JsonLd data={[appLd, faqLd, crumbs, webPageJsonLd(locale, 'tools/arabic-rtl-text-fixer', c.metaTitle, c.metaDesc)]} />
      <SiteTicker items={bidi(c.ticker)} />
      <SiteNav />

      <header className="page-header zq-header">
        <div className="container">
          <nav className="zq-crumbs" aria-label="Breadcrumb">
            <Link href="/">{c.crumbHome}</Link>
            <span aria-hidden="true">/</span>
            <Link href={'/tools' as never}>{c.crumbTools}</Link>
          </nav>
          <div className="eyebrow">{c.eyebrow}</div>
          <h1>
            {c.title1}<br />
            <span className="serif">{c.title2}</span>
          </h1>
          <p>{bidi(c.desc)}</p>
        </div>
      </header>

      <section className="zq-section">
        <div className="container">
          <RtlTextFixer ui={c.ui} />
        </div>
      </section>

      <section className="compare-section">
        <div className="container zq-phase">
          <div>
            <h2 className="section-title">{c.whyTitle1} <span className="serif">{c.whyTitle2}</span></h2>
            {c.whyParas.map((p, i) => <p key={i} className="zq-prose">{bidi(p)}</p>)}
          </div>
          <figure className="rt-example">
            <figcaption>{bidi(c.exampleText)}</figcaption>
            <div className="zq-out-label"><span>{c.exampleBefore}</span></div>
            <div className="rt-preview rt-preview-before" dir="rtl" lang="ar">{RTL_EXAMPLE}</div>
            <div className="zq-out-label"><span>{c.exampleAfter}</span></div>
            <div className="rt-preview rt-preview-after" dir="rtl" lang="ar">{isolateLatin(RTL_EXAMPLE)}</div>
          </figure>
        </div>
      </section>

      <section>
        <div className="container">
          <h2 className="section-title">{c.howTitle1} <span className="serif">{c.howTitle2}</span></h2>
          <ol className="zq-steps">
            {c.howSteps.map(s => (
              <li key={s.title}>
                <h3>{bidi(s.title)}</h3>
                <p>{bidi(s.text)}</p>
              </li>
            ))}
          </ol>
          <aside className="zq-reads rt-reads">
            <h3>{c.readTitle}</h3>
            {c.reads.map(r => (
              <Link key={r.href} href={r.href as never}>
                {bidi(r.label)} <span className="arrow"><Icon name="arrow-right" mirror={false} /></span>
              </Link>
            ))}
          </aside>
        </div>
      </section>

      <section className="compare-section">
        <div className="container zq-faq">
          <h2 className="section-title">{c.faqTitle1} <span className="serif">{c.faqTitle2}</span></h2>
          <FAQAccordion items={faqItems} />
        </div>
      </section>

      <section className="mega-cta">
        <div className="container mega-cta-content">
          <h2>{c.ctaTitle}</h2>
          <p>{c.ctaDesc}</p>
          <div className="mega-cta-actions">
            <Link href="/services" className="btn-big">
              {c.ctaBtn} <span className="arrow"><Icon name="arrow-up-right" mirror={false} /></span>
            </Link>
          </div>
        </div>
      </section>

      <SiteFooter />
    </>
  )
}
