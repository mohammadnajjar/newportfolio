import { setRequestLocale } from 'next-intl/server'
import { JsonLd, PERSON_ID, absoluteUrl, breadcrumbJsonLd, buildMetadata, webPageJsonLd } from '@/lib/seo'
import { Link } from '@/lib/i18n/navigation'
import SiteTicker from '@/modules/common/SiteTicker'
import SiteNav from '@/modules/common/SiteNav'
import SiteFooter from '@/modules/common/SiteFooter'
import FAQAccordion from '@/modules/faq/FAQAccordion'
import ZatcaQrTool from '@/modules/tools/ZatcaQrTool'
import { zatcaCopy } from '@/data/tools/zatca-qr'
import { Icon } from '@/modules/icons'

interface PageProps {
  params: Promise<{ locale: string }>
}

const PATH = 'tools/zatca-qr'
const copyFor = (locale: string) => zatcaCopy[locale === 'ar' ? 'ar' : 'en']

export async function generateMetadata({ params }: PageProps) {
  const { locale } = await params
  const c = copyFor(locale)
  return buildMetadata({ locale, path: PATH, title: c.metaTitle, description: c.metaDesc, absoluteTitle: true })
}

export default async function ZatcaQrPage({ params }: PageProps) {
  const { locale } = await params
  setRequestLocale(locale)
  const c = copyFor(locale)

  const appLd = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    '@id': `${absoluteUrl(locale, PATH)}#app`,
    name: c.appName,
    url: absoluteUrl(locale, PATH),
    description: c.metaDesc,
    inLanguage: locale,
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Any',
    browserRequirements: 'Requires JavaScript. Runs fully in the browser.',
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'SAR' },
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
      acceptedAnswer: { '@type': 'Answer', text: item.a.replace(/<[^>]+>/g, '') },
    })),
  }

  const crumbs = breadcrumbJsonLd(locale, [
    [c.crumbHome, ''],
    [c.crumbTools, 'tools'],
    [c.crumbName, PATH],
  ])

  return (
    <>
      <JsonLd data={[appLd, faqLd, crumbs, webPageJsonLd(locale, 'tools/zatca-qr', c.metaTitle, c.metaDesc)]} />
      <SiteTicker items={c.ticker} />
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
          <p>{c.desc}</p>
        </div>
      </header>

      <section className="zq-section">
        <div className="container">
          <ZatcaQrTool ui={c.ui} />
        </div>
      </section>

      <section className="compare-section">
        <div className="container">
          <h2 className="section-title">{c.howTitle1} <span className="serif">{c.howTitle2}</span></h2>
          <ol className="zq-steps">
            {c.howSteps.map(s => (
              <li key={s.title}>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>

          <h2 className="section-title zq-subtitle">{c.tlvTitle1} <span className="serif">{c.tlvTitle2}</span></h2>
          <p className="section-desc">{c.tlvDesc}</p>
          <div className="compare-wrap">
            <table className="compare-table zq-table">
              <thead>
                <tr>{c.tlvHead.map(h => <th key={h}>{h}</th>)}</tr>
              </thead>
              <tbody>
                {c.tlvRows.map(row => (
                  <tr key={row[0]}>
                    <td className="zq-mono" dir="ltr">{row[0]}</td>
                    <td>{row[1]}</td>
                    <td>{row[2]}</td>
                    <td className="zq-mono" dir="auto">{row[3]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section>
        <div className="container zq-phase">
          <div>
            <h2 className="section-title">{c.phaseTitle1} <span className="serif">{c.phaseTitle2}</span></h2>
            {c.phaseParas.map((p, i) => <p key={i} className="zq-prose">{p}</p>)}
          </div>
          <aside className="zq-reads">
            <h3>{c.readTitle}</h3>
            {c.reads.map(r => (
              <Link key={r.href} href={r.href as never}>
                {r.label} <span className="arrow"><Icon name="arrow-right" mirror={false} /></span>
              </Link>
            ))}
          </aside>
        </div>
      </section>

      <section className="compare-section">
        <div className="container zq-faq">
          <h2 className="section-title">{c.faqTitle1} <span className="serif">{c.faqTitle2}</span></h2>
          <FAQAccordion items={c.faq} />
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

