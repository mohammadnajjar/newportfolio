import { notFound } from 'next/navigation'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import { Link } from '@/lib/i18n/navigation'
import { SiteTicker, SiteNav, SiteFooter } from '@/modules/common'
import { getProjectDetails, getProjectMetaDescription, getRelatedProjectSlugs } from '@/lib/projects'
import { JsonLd, PERSON_ID, absoluteUrl, breadcrumbJsonLd, buildMetadata, personRef } from '@/lib/seo'
import { appConfig } from '@/config/app.config'
import { projectDates } from '@/lib/git-dates'
import { Icon, IconText } from '@/modules/icons'

// Same inline styles as the live export: screenshots fill their aspect-ratio box
const fillImage = { position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', display: 'block' } as const
const galleryNum = { zIndex: 2, background: 'rgba(10,10,10,0.55)', color: '#f5f1e8', padding: '3px 9px', borderRadius: '999px' } as const

interface PageProps {
  params: Promise<{ slug: string; locale: string }>
}

export function generateStaticParams() {
  return Object.keys(getProjectDetails('en')).map(slug => ({ slug }))
}

export async function generateMetadata({ params }: PageProps) {
  const { slug, locale } = await params
  const p = getProjectDetails(locale)[slug]
  if (!p) return {}
  const t = await getTranslations({ locale, namespace: 'project' })
  const dates = projectDates(slug)
  return buildMetadata({
    locale,
    path: `projects/${slug}`,
    title: `${p.title} | ${t('metaCaseStudy')}`,
    description: getProjectMetaDescription(locale, slug, p.summary),
    type: 'article',
    publishedTime: dates.datePublished,
    modifiedTime: dates.dateModified,
  })
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug, locale } = await params
  setRequestLocale(locale)
  const p = getProjectDetails(locale)[slug]
  if (!p) notFound()
  const t = await getTranslations('project')

  const nextHref = `/projects/${p.next.slug}`
  const all = getProjectDetails(locale)
  const related = getRelatedProjectSlugs(slug).map(s => all[s]).filter((r): r is NonNullable<typeof r> => !!r)
  const tNav = await getTranslations('nav')
  const pageUrl = absoluteUrl(locale, `projects/${slug}`)
  const dates = projectDates(slug)
  const articleLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    '@id': `${pageUrl}#article`,
    headline: p.title,
    description: getProjectMetaDescription(locale, slug, p.summary),
    inLanguage: locale,
    url: pageUrl,
    mainEntityOfPage: pageUrl,
    image: `${appConfig.site.url}${p.cover || p.image || '/og-card.png'}`,
    articleSection: t('metaCaseStudy'),
    ...(p.techStack.length ? { keywords: p.techStack.join(', ') } : {}),
    ...(dates.datePublished ? { datePublished: dates.datePublished } : {}),
    ...(dates.dateModified ? { dateModified: dates.dateModified } : {}),
    author: personRef(),
    publisher: { '@id': PERSON_ID },
  }

  // Ahrefs classes case studies as product pages, so each also carries a standalone Product node.
  // No Offer, rating or review: these pages show no real price and no reviews.
  const productLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    '@id': `${pageUrl}#product`,
    name: p.title,
    description: getProjectMetaDescription(locale, slug, p.summary),
    image: `${appConfig.site.url}${p.cover || p.image || '/og-card.png'}`,
    url: pageUrl,
    category: p.category,
    brand: { '@type': 'Brand', name: 'Mohammad Najjar' },
  }

  return (
    <>
      <JsonLd
        data={[
          articleLd,
          productLd,
          breadcrumbJsonLd(locale, [
            [locale === 'ar' ? 'الرئيسية' : 'Home', ''],
            [tNav('work'), 'work'],
            [p.title, `projects/${slug}`],
          ]),
        ]}
      />
      <SiteTicker items={p.tickerItems} />
      <SiteNav active="work" />

      <header className="project-hero">
        <div className="container">
          <Link href={'/work' as never} className="project-back"><IconText text={t('back')} /></Link>

          <div className="project-meta-row">
            <span>{p.category}</span>
            <span className="pipe">/</span>
            <span>{p.year}</span>
            <span className="pipe">/</span>
            <span>{p.duration}</span>
            <span className="pipe">/</span>
            <span>{p.role}</span>
          </div>

          <h1 className="project-title">{p.title}</h1>

          <p className="project-summary">{p.summary}</p>

          <div className="project-hero-actions">
            {p.liveUrl && (
              <a href={p.liveUrl} className="btn-big" target="_blank" rel="noopener noreferrer">
                {t('viewLive')} <span className="arrow"><Icon name="arrow-up-right" mirror={false} /></span>
              </a>
            )}
            <a href="#methods" className="btn-ghost"><IconText text={t('readStory')} /></a>
          </div>
        </div>

        <div className={`project-cover ${p.tone}`}>
          {p.cover ? (
            <img
              src={p.cover}
              alt={p.title}
              width={1760}
              height={990}
              decoding="async"
              style={fillImage}
            />
          ) : (
            <div className="project-cover-inner">{p.coverInitial}</div>
          )}
        </div>
      </header>

      <section className="project-body" id="methods">
        <div className="container">
          <div className="project-layout">
            <div className="project-narrative">
              <h2>{t('methodsTitle1')} <span className="serif">{t('methodsTitle2')}</span></h2>

              <h3>{t('challenge')}</h3>
              {p.narrative.challenge.map((para, i) => <p key={i}>{para}</p>)}

              <div className="divider"></div>

              <h3>{t('architecture')}</h3>
              {p.narrative.architecture.map((para, i) => <p key={i}>{para}</p>)}
              {p.narrative.architectureBullets.length > 0 && (
                <ul>
                  {p.narrative.architectureBullets.map((b, i) => <li key={i}>{b}</li>)}
                </ul>
              )}

              <div className="divider"></div>

              <h3>{t('shipped')}</h3>
              {p.narrative.whatShipped.map((para, i) => <p key={i}>{para}</p>)}
              {p.narrative.whatShippedBullets.length > 0 && (
                <ul>
                  {p.narrative.whatShippedBullets.map((b, i) => <li key={i}>{b}</li>)}
                </ul>
              )}

              <div className="divider"></div>

              <h3>{t('outcome')}</h3>
              {p.narrative.outcome.map((para, i) => <p key={i}>{para}</p>)}
            </div>

            <aside className="project-sidebar">
              <h4>{t('details')}</h4>
              {p.details.map((d, i) => (
                <div key={i} className="project-detail-item">
                  <div className="lbl">{d.lbl}</div>
                  <div className="val">
                    {d.val}
                    {d.small && <small>{d.small}</small>}
                  </div>
                </div>
              ))}

              <h4 style={{ marginTop: '32px' }} id="related-case-studies">{t('related')}</h4>
              <nav aria-labelledby="related-case-studies">
                <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
                  {related.map(r => (
                    <li key={r.slug} className="project-detail-item">
                      <div className="val">
                        <Link href={`/projects/${r.slug}` as never}>{r.title}</Link>
                        <small>{r.category}</small>
                      </div>
                    </li>
                  ))}
                </ul>
              </nav>
            </aside>
          </div>
        </div>
      </section>

      <section className="kpi-strip">
        <div className="container">
          <div className="section-eyebrow">{t('numbersEyebrow')}</div>
          <h2 className="section-title">{t('numbersTitle1')} <span className="serif">{t('numbersTitle2')}</span></h2>
          <div className="kpi-grid">
            {p.kpis.map((k, i) => (
              <div key={i} className="kpi-card">
                <div className="lbl">{k.lbl}</div>
                <div className="num">
                  {k.num}
                  {k.plus && <span className="plus">{k.plus}</span>}
                </div>
                <div className="desc">{k.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="tech-strip">
        <div className="container">
          <div className="eyebrow">{t('techEyebrow')}</div>
          <h2>{t('techTitle1')} <span className="serif">{t('techTitle2')}</span></h2>
          <div className="tech-row">
            {p.techStack.map(t => (
              <div key={t} className="tech-pill">{t}</div>
            ))}
          </div>
        </div>
      </section>

      <section className="gallery-section">
        <div className="container">
          <div className="section-eyebrow">{t('galleryEyebrow')}</div>
          <h2 className="section-title">{t('galleryTitle1')} <span className="serif">{t('galleryTitle2')}</span></h2>
          <div className="gallery-grid">
            {p.gallery.map((g, i) => {
              const num = String(i + 1).padStart(2, '0')
              return g.image ? (
                <div key={i} className="gallery-item">
                  <img
                    src={g.image}
                    alt={locale === 'ar' ? `${p.title} لقطة شاشة ${i + 1}` : `${p.title} screenshot ${i + 1}`}
                    width={900}
                    height={675}
                    loading="lazy"
                    decoding="async"
                    style={fillImage}
                  />
                  <span className="num" style={galleryNum}>{num}</span>
                </div>
              ) : (
                <div key={i} className={`gallery-item ${g.tone}`}>
                  <span className="num">{num}</span>
                  <span className="label">{g.label}</span>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section className="next-project">
        <div className="container">
          <div className="eyebrow">{t('nextEyebrow')}</div>
          <Link href={nextHref as never} className="next-link">
            <h3>
              {p.next.title}
              <br />
              <span style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontWeight: 400, color: 'rgba(255,255,255,0.55)' }}>
                {t('nextLabel')}
              </span>
            </h3>
            <span className="arrow-big"><Icon name="arrow-right" mirror={false} /></span>
          </Link>
        </div>
      </section>

      <SiteFooter />
    </>
  )
}
