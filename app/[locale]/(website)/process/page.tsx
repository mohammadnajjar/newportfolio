import { getTranslations, setRequestLocale } from 'next-intl/server'
import { JsonLd, PERSON_ID, absoluteUrl, buildMetadata, personRef } from '@/lib/seo'
import { appConfig } from '@/config/app.config'
import { staticPageDates } from '@/lib/git-dates'
import { Link } from '@/lib/i18n/navigation'
import SiteTicker from '@/modules/common/SiteTicker'
import SiteNav from '@/modules/common/SiteNav'
import SiteFooter from '@/modules/common/SiteFooter'
import { Icon, TechLogo } from '@/modules/icons'
import { PhotoBanner } from '@/modules/common/PhotoBlocks'
import { DtProcess } from '@/modules/common/DtBlocks'

interface PageProps {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: PageProps) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'processPage' })
  const dates = staticPageDates('process')
  return buildMetadata({ locale, path: 'process', title: t('metaTitle'), description: t('metaDesc'), type: 'article', publishedTime: dates.datePublished, modifiedTime: dates.dateModified })
}

// Tool marks: the official Simple Icons shapes in one colour, the same family treatment as every logo on the site.
const toolLogos: Record<string, string> = {
  Linear: '/icons/linear-5E6AD2.svg',
  Figma: '/icons/figma-F24E1E.svg',
  Laravel: '/icons/laravel-FF2D20.svg',
  'React + Vite': '/icons/react-61DAFB.svg',
  Flutter: '/icons/flutter-02569B.svg',
  'Docker + CI': '/icons/docker-2496ED.svg',
  'MySQL / Postgres': '/icons/postgresql-4169E1.svg',
  'Slack / WhatsApp': '/icons/slack-4A154B.svg',
}

export default async function ProcessPage({ params }: PageProps) {
  const { locale } = await params
  setRequestLocale(locale)
  const t = await getTranslations('processPage')

  const stages = t.raw('stages') as Array<{ n: string; t: string; sub: string; p: string; li: string[]; time: string }>
  const principles = t.raw('principles.items') as Array<[string, string, string]>
  const tools = t.raw('tools.items') as Array<{ lbl: string; name: string; desc: string }>

  // The process page is a long-form write-up of how a project runs: an Article with git-history dates.
  const pageUrl = absoluteUrl(locale, 'process')
  const articleLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    '@id': `${pageUrl}#article`,
    headline: t('metaTitle'),
    description: t('metaDesc'),
    inLanguage: locale,
    url: pageUrl,
    mainEntityOfPage: pageUrl,
    image: `${appConfig.site.url}/og-card.png`,
    ...staticPageDates('process'),
    author: personRef(),
    publisher: { '@id': PERSON_ID },
  }

  return (
    <>
      <JsonLd data={articleLd} />
      <SiteTicker items={t('ticker')} />
      <SiteNav active="process" />

      <header className="page-header">
        <div className="container">
          <div className="eyebrow">{t('header.eyebrow')}</div>
          <h1>{t('header.title1')}<br /><span className="serif">{t('header.title2')}</span><br />{t('header.title3')}</h1>
          <p>{t('header.desc')}</p>
        </div>
      </header>

      <PhotoBanner id="process-room" locale={locale} />

      <section>
        <div className="container">
          <div className="process-list">
            {stages.map(s => (
              <div key={s.n} className="process-row">
                <div className="process-num-big">{s.n}</div>
                <div className="process-head">
                  <h3>{s.t}</h3>
                  <div className="process-subtitle">{s.sub}</div>
                </div>
                <div className="process-body">
                  <p>{s.p}</p>
                  <ul>
                    {s.li.map(item => <li key={item}>{item}</li>)}
                  </ul>
                </div>
                <div className="process-time">{s.time}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <DtProcess locale={locale} />

      <section className="principles-section">
        <div className="container">
          <div className="eyebrow">{t('principles.eyebrow')}</div>
          <h2>{t('principles.title1')} <span className="serif">{t('principles.title2')}</span></h2>
          <div className="principles-grid">
            {principles.map(([n, title, desc]) => (
              <div className="principle" key={n}>
                <div className="principle-num">{n}</div>
                <h3>{title}</h3>
                <p>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="tools-section">
        <div className="container">
          <div className="section-intro">
            <div className="section-eyebrow">{t('tools.eyebrow')}</div>
            <h2>{t('tools.title1')} <span className="serif">{t('tools.title2')}</span></h2>
          </div>
          <div className="tools-grid">
            {tools.map(({ lbl, name, desc }) => (
              <div className="tool-card" key={name}>
                <div className="tool-card-logo">{toolLogos[name] && <TechLogo src={toolLogos[name]} size={36} />}</div>
                <div className="tool-label">{lbl}</div>
                <h4>{name}</h4>
                <p>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mega-cta">
        <div className="container mega-cta-content">
          <h2>{t('megaCta.title1')}<br />{t('megaCta.title2')} <span className="serif">{t('megaCta.title3')}</span></h2>
          <p>{t('megaCta.desc')}</p>
          <Link href="/contact" className="btn-big">
            {t('megaCta.cta')} <span className="arrow"><Icon name="arrow-up-right" mirror={false} /></span>
          </Link>
        </div>
      </section>

      <SiteFooter headline="talk" />
    </>
  )
}
