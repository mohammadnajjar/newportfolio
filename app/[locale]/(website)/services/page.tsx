import { getTranslations, setRequestLocale } from 'next-intl/server'
import { JsonLd, buildMetadata, organizationJsonLd, servicePackagesJsonLd, webPageJsonLd } from '@/lib/seo'
import { appConfig } from '@/config/app.config'
import { Link } from '@/lib/i18n/navigation'
import SiteTicker from '@/modules/common/SiteTicker'
import SiteNav from '@/modules/common/SiteNav'
import SiteFooter from '@/modules/common/SiteFooter'
import TechStack from '@/modules/services/TechStack'
import { Icon, IconText, type IconName } from '@/modules/icons'
import { DtHome, DtServices, DtAbout, DtProcess } from '@/modules/common/DtBlocks'
import { PhotoBanner, PhotoStrip } from '@/modules/common/PhotoBlocks'

const SERVICE_ICONS: Record<string, IconName> = { 'system-design': 'tree-structure', 'business-systems': 'buildings', websites: 'browser', 'mobile-apps': 'device-mobile' }
const STEP_ICONS: IconName[] = ['calendar-check', 'document', 'rocket']
// Sector cards: the messages store a stable key, the icon comes from the site icon set (never emoji).
const INDUSTRY_ICONS: Record<string, IconName> = {
  recycle: 'recycle',
  storefront: 'storefront',
  truck: 'truck',
  'first-aid': 'first-aid',
  building: 'building',
  payments: 'currency',
  'address-book': 'address-book',
  graduation: 'graduation-cap',
}

interface PageProps {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: PageProps) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'servicesPage' })
  return buildMetadata({ locale, path: 'services', title: t('metaTitle'), description: t('metaDesc') })
}

interface ServiceItem {
  num: string
  slug: string
  icon: string
  title: string
  desc: string
  features: string[]
  for?: string
  duration?: string
  priceLabel: string
  price: string
}

interface IndustryItem {
  icon: string
  title: string
  desc: string
  proof: string
}

export default async function ServicesPage({ params }: PageProps) {
  const { locale } = await params
  setRequestLocale(locale)
  const t = await getTranslations('servicesPage')

  const services = t.raw('items') as ServiceItem[]
  const industries = t.raw('industries.items') as IndustryItem[]
  const compareRowLabels = t.raw('compare.rows') as string[]

  // Same comparison matrix as before
  // Columns: system design, business systems, websites, mobile apps.
  const compareValues: boolean[][] = [
    [true, true, true, true],
    [true, true, true, true],
    [false, true, true, true],
    [true, true, true, true],
    [false, true, true, true],
    [false, true, true, true],
    [true, true, true, true],
    [true, true, true, true],
    [false, true, true, true],
    [true, true, false, false],
    [true, true, false, false],
    [true, true, true, true],
  ]

  return (
    <>
      <JsonLd
        data={[
          organizationJsonLd(),
          webPageJsonLd(locale, 'services', t('metaTitle'), t('metaDesc')),
          ...servicePackagesJsonLd(locale, services),
        ]}
      />
      <SiteTicker items={t('ticker')} />
      <SiteNav active="services" />

      <header className="page-header">
        <div className="container">
          <div className="eyebrow">{t('header.eyebrow')}</div>
          <h1>
            {t('header.title1')}<br />
            <span className="highlight">{t('header.title2')}</span>
          </h1>
          <p>{t('header.desc')}</p>
        </div>
      </header>

      <PhotoBanner id="services-desk" locale={locale} />

      <section className="start-section">
        <div className="container">
          <h2 className="start-title">{t('howToStart.title')}</h2>
          <ol className="start-steps">
            {(t.raw('howToStart.steps') as { t: string; p: string }[]).map((step, i) => {
              return (
                <li key={step.t} className="start-step">
                  <span className="start-num">{i + 1}</span>
                  <Icon name={STEP_ICONS[i] ?? 'rocket'} size={28} />
                  <h3>{step.t}</h3>
                  <p>{step.p}</p>
                </li>
              )
            })}
          </ol>
          <div className="start-actions">
            <a href={appConfig.contact.cal} target="_blank" rel="noopener noreferrer" className="btn-big">
              {t('howToStart.cta')} <span className="arrow"><Icon name="arrow-up-right" mirror={false} /></span>
            </a>
            <a href={appConfig.contact.whatsappUrl} target="_blank" rel="noopener noreferrer" className="start-wa">
              <Icon name="whatsapp" size={18} /> {t('howToStart.whatsapp')}
            </a>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="services-grid services-grid-4">
            {services.map((s, i) => {
              return (
                <div key={s.slug} className={`service-block${i === 0 ? ' featured' : ''}`} id={s.slug}>
                  <div className="service-num">{s.num}</div>
                  <div className="service-icon"><Icon name={SERVICE_ICONS[s.slug] ?? 'tree-structure'} size={26} /></div>
                  <h3>{s.title}</h3>
                  {s.for && <p className="service-for"><strong>{t('forLabel')}:</strong> {s.for}</p>}
                  <p>{s.desc}</p>
                  <ul className="service-list">
                    {s.features.map(f => <li key={f}>{f}</li>)}
                  </ul>
                  <div className="service-facts">
                    {s.duration && <span><strong>{t('durationLabel')}:</strong> {s.duration}</span>}
                    <span className="service-price">{s.priceLabel} <strong>{s.price}</strong></span>
                  </div>
                  <div className="service-actions">
                    <a href={appConfig.contact.cal} target="_blank" rel="noopener noreferrer" className="service-cta" aria-label={`${t('getQuote')}: ${s.title}`}>
                      {t('getQuote')} <span className="arrow"><Icon name="arrow-right" mirror={false} /></span>
                    </a>
                    <a
                      href={`https://wa.me/971501026045?text=${encodeURIComponent(t('whatsappMessage', { title: s.title }))}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="service-cta-secondary"
                      aria-label={`${t('askWhatsapp')}: ${s.title}`}
                    >
                      {t('askWhatsapp')}
                    </a>
                  </div>
                </div>
              )
            })}
          </div>
          <p className="services-not-sure">{t('howToStart.notSure')}</p>
          <p className="services-not-sure">
            {locale === 'ar' ? 'تخطط لربط أنظمتك وترتيب بياناتك على مراحل؟' : 'Planning to connect your systems and fix your data in phases?'}{' '}
            <Link href={'/digital-transformation' as never}>{locale === 'ar' ? 'التحول الرقمي في الإمارات والسعودية' : 'Digital transformation in the UAE and Saudi Arabia'}</Link>
          </p>
        </div>
      </section>

      <DtServices locale={locale} photoId="servers-a" />

      <section className="compare-section">
        <div className="container">
          <div className="section-intro">
            <div className="section-eyebrow">{t('compare.eyebrow')}</div>
            <h2 className="section-title">{t('compare.title1')} <span className="serif">{t('compare.title2')}</span></h2>
            <p className="section-desc"><IconText text={t('compare.desc')} /></p>
          </div>

          <div className="compare-wrap">
            <table className="compare-table">
              <thead>
                <tr>
                  <th>{t('compare.headerWhat')}</th>
                  <th>{t('compare.headerBuild')}<br /><span className="th-sub">{t('compare.headerBuildSub')}</span></th>
                  <th>{t('compare.headerMobile')}<br /><span className="th-sub">{t('compare.headerMobileSub')}</span></th>
                  <th>{t('compare.headerOptimize')}<br /><span className="th-sub">{t('compare.headerOptimizeSub')}</span></th>
                  <th>{t('compare.headerAdvisory')}<br /><span className="th-sub">{t('compare.headerAdvisorySub')}</span></th>
                </tr>
              </thead>
              <tbody>
                {compareRowLabels.map((label, i) => (
                  <tr key={i}>
                    <td>{label}</td>
                    {compareValues[i].map((v, j) => (
                      <td key={j} className={v ? 'yes' : 'no'}>{v ? <Icon name="check" title={t('compare.yes')} /> : <Icon name="minus" title={t('compare.no')} />}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="compare-note"><IconText text={t('compare.note')} /></p>
        </div>
      </section>

      <section className="industry-section">
        <div className="container">
          <div className="section-intro">
            <div className="section-eyebrow">{t('industries.eyebrow')}</div>
            <h2 className="section-title">
              {t('industries.title1')} <span className="serif">{t('industries.title2')}</span>
            </h2>
            <p className="section-desc">{t('industries.desc')}</p>
          </div>

          <PhotoStrip ids={['sector-containers', 'sector-shop', 'ksa-road']} locale={locale} />
          <p className="ph-strip-note" style={{ marginBottom: '40px' }}>
            {locale === 'ar' ? 'صور توضيحية لبيئات القطاعات التي أعمل فيها. لا تظهر هنا مواقع عملاء.' : 'Illustrative photos of the environments in these sectors. No client sites are shown.'}
          </p>

          <div className="industry-grid">
            {industries.map(ind => (
              <div key={ind.title} className="industry-card">
                <div className="industry-icon">
                  <Icon name={INDUSTRY_ICONS[ind.icon] ?? 'buildings'} size={28} duotone />

                </div>
                <h3>{ind.title}</h3>
                <p>{ind.desc}</p>
                <div className="industry-proof">{ind.proof}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="section-intro">
            <div className="section-eyebrow">{t('stack.eyebrow')}</div>
            <h2 className="section-title">
              {t('stack.title1')} <span className="serif">{t('stack.title2')}</span>
            </h2>
            <p className="section-desc">{t('stack.desc')}</p>
          </div>
          <TechStack />
        </div>
      </section>

      <section className="mega-cta">
        <div className="container mega-cta-content">
          <h2>{t('megaCta.title1')}<br />{t('megaCta.title2')} <span className="serif">{t('megaCta.title3')}</span></h2>
          <p>{t('megaCta.desc')}</p>
          <div className="mega-cta-actions">
            <Link href="/contact" className="btn-big">
              {t('megaCta.ctaPrimary')} <span className="arrow"><Icon name="arrow-up-right" mirror={false} /></span>
            </Link>
            <a
              href="https://wa.me/971501026045?text=Hi%20Mohammad%2C%20I%27d%20like%20to%20discuss%20a%20project."
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost btn-ghost-light"
            >
              <IconText text={t('megaCta.ctaSecondary')} />
            </a>
          </div>
          <div className="mega-cta-note">
            <IconText text={t('megaCta.note')} />
          </div>
        </div>
      </section>

      <SiteFooter headline="talk" />
    </>
  )
}
