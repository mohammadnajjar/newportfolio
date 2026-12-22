import { setRequestLocale } from 'next-intl/server'
import { appConfig } from '@/config/app.config'
import { Link } from '@/lib/i18n/navigation'
import { SiteTicker, SiteNav, SiteFooter } from '@/modules/common'
import { isolateLatin } from '@/lib/bidi'
import { getAboutCopy, type AboutLink } from '@/data/about'
import { staticPageDates } from '@/lib/git-dates'
import { JsonLd, absoluteUrl, breadcrumbJsonLd, buildMetadata, personJsonLd } from '@/lib/seo'
import { PhotoBanner } from '@/modules/common/PhotoBlocks'
import { DtAbout } from '@/modules/common/DtBlocks'

interface PageProps {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: PageProps) {
  const { locale } = await params
  const c = getAboutCopy(locale)
  // The title already contains the name, so skip the "%s — name" template.
  return buildMetadata({ locale, path: 'about', title: c.metaTitle, description: c.metaDesc, absoluteTitle: true })
}

const isInternal = (href: string) => href.startsWith('/')

export default async function AboutPage({ params }: PageProps) {
  const { locale } = await params
  setRequestLocale(locale)
  const c = getAboutCopy(locale)
  const isAr = locale === 'ar'
  const bidi = (s: string) => (isAr ? isolateLatin(s) : s)
  const pageUrl = absoluteUrl(locale, 'about')

  // Same Person node as the rest of the site (same @id), not a second Person.
  const { '@context': _ctx, ...person } = personJsonLd()
  void _ctx

  const profileLd = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    '@id': `${pageUrl}#profile`,
    url: pageUrl,
    name: c.metaTitle,
    description: c.metaDesc,
    inLanguage: locale,
    isPartOf: { '@id': `${appConfig.site.url}/#website` },
    mainEntity: person,
    ...staticPageDates('about'),
  }

  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${pageUrl}#faq`,
    inLanguage: locale,
    mainEntity: c.questions.map(item => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: [item.a, ...(item.bullets ?? [])].join(' '),
      },
    })),
  }

  const breadcrumbLd = breadcrumbJsonLd(locale, [
    [c.breadcrumbHome, ''],
    [c.breadcrumbAbout, 'about'],
  ])

  const renderLink = (link: AboutLink) => {
    const label = (
      <>
        {bidi(link.label)}
        {link.note ? <span>{bidi(link.note)}</span> : null}
      </>
    )
    return isInternal(link.href) ? (
      <Link key={link.href} href={link.href as never} className="website-chip">{label}</Link>
    ) : (
      <a
        key={link.href}
        href={link.href}
        className="website-chip"
        {...(link.href.startsWith('http') ? { target: '_blank', rel: 'me noopener noreferrer' } : {})}
      >
        {label}
      </a>
    )
  }

  return (
    <>
      <JsonLd data={[profileLd, faqLd, breadcrumbLd]} />
      <SiteTicker items={c.ticker} />
      <SiteNav />

      <header className="page-header">
        <div className="container">
          <div className="eyebrow">{c.eyebrow}</div>
          <h1>{c.title1}<br /><span className="serif">{c.title2}</span></h1>
          <p>{bidi(c.summary)}</p>
        </div>
      </header>

      <PhotoBanner id="about-notes" locale={locale} />

      <section>
        <div className="container">
          <div className="faq-layout">
            <aside className="faq-sidebar">
              <h4>{c.sidebarTitle}</h4>
              {c.questions.map(item => (
                <a key={item.id} href={`#${item.id}`}>{bidi(item.q)}</a>
              ))}
            </aside>

            <div>
              {c.questions.map(item => (
                <div key={item.id} className="faq-group" id={item.id}>
                  <h2 className="faq-group-title" style={{ marginBottom: '16px' }}>{bidi(item.q)}</h2>
                  <p style={{ fontSize: '18px', lineHeight: 1.65, color: 'var(--ink-soft)', maxWidth: '720px' }}>
                    {bidi(item.a)}
                  </p>

                  {item.bullets ? (
                    <ul className="exp-bullets" style={{ marginTop: '16px', maxWidth: '720px' }}>
                      {item.bullets.map(b => <li key={b}>{bidi(b)}</li>)}
                    </ul>
                  ) : null}

                  {item.chips ? (
                    <div className="websites-list" style={{ marginTop: '20px' }}>
                      {item.chips.map(s => (
                        <span key={s} className="website-chip" style={{ cursor: 'default' }}>{bidi(s)}</span>
                      ))}
                    </div>
                  ) : null}

                  {item.links ? (
                    <div className="websites-list" style={{ marginTop: '20px' }}>
                      {item.links.map(renderLink)}
                    </div>
                  ) : null}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="results-strip">
        <div className="container">
          <div className="results-row">
            <div className="result-item">
              <div className="result-big">6<span className="plus">+</span></div>
              <div className="result-lbl">{c.results.years}</div>
            </div>
            <div className="result-item">
              <div className="result-big">120<span className="plus">+</span></div>
              <div className="result-lbl">{c.results.projects}</div>
            </div>
            <div className="result-item">
              <div className="result-big">11</div>
              <div className="result-lbl">{c.results.engineers}</div>
            </div>
            <div className="result-item">
              <div className="result-big">14<span className="plus">+</span></div>
              <div className="result-lbl">{c.results.industries}</div>
            </div>
          </div>
        </div>
      </div>

      <DtAbout locale={locale} photoId="about-code" />

      <SiteFooter headline="talk" />
    </>
  )
}
