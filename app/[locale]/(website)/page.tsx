import { appConfig } from '@/config/app.config'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import { Link } from '@/lib/i18n/navigation'
import SiteTicker from '@/modules/common/SiteTicker'
import SiteNav from '@/modules/common/SiteNav'
import SiteFooter from '@/modules/common/SiteFooter'
import FAQAccordion from '@/modules/faq/FAQAccordion'
import SkillsGrid from '@/modules/experience/SkillsGrid'
import { JsonLd, buildMetadata, organizationJsonLd, personJsonLd, servicePackagesJsonLd, webPageJsonLd, websiteJsonLd, type ServicePackage } from '@/lib/seo'
import { Icon, IconText, TechLogo } from '@/modules/icons'
import TestimonialSlider from '@/modules/common/TestimonialSlider'
import { linkedinRecommendations } from '@/data/testimonials'
import { DtHome } from '@/modules/common/DtBlocks'
import { PhotoStrip } from '@/modules/common/PhotoBlocks'

interface Props {
  params: Promise<{ locale: string }>
}

function WorkShot({ src, alt }: { src: string; alt: string }) {
  return (
    <div style={{ marginTop: 22, border: '2px solid currentColor', borderRadius: 12, overflow: 'hidden' }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        style={{ display: 'block', width: '100%', aspectRatio: '16/10', objectFit: 'cover', objectPosition: 'top center' }}
      />
    </div>
  )
}

export async function generateMetadata({ params }: Props) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'home' })
  return buildMetadata({
    locale,
    path: '',
    title: t('metaTitle'),
    description: t('metaDesc'),
    absoluteTitle: true,
  })
}

export default async function HomePage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale)
  const t = await getTranslations('home')

  const services = t.raw('services.items') as Array<{ title: string; desc: string; priceLabel: string; price: string }>
  const processItems = t.raw('process.items') as Array<{ t: string; d: string; time: string }>
  const faqItems = t.raw('faq.items') as Array<{ q: string; a: string }>
  const tA = await getTranslations('homeArchitect')
  // The service cards show the same four fixed-price packages as /services/ (same @id per package).
  const packages = (await getTranslations('servicesPage')).raw('items') as ServicePackage[]
  const architectItems = tA.raw('items') as Array<{ title: string; desc: string }>

  const serviceMeta = [
    { num: '01', icon: 'tree-structure' as const, featured: true },
    { num: '02', icon: 'buildings' as const, featured: false },
    { num: '03', icon: 'browser' as const, featured: false },
    { num: '04', icon: 'device-mobile' as const, featured: false },
  ]

  return (
    <>
      <JsonLd data={[personJsonLd(), organizationJsonLd(), websiteJsonLd(), webPageJsonLd(locale, '', t('metaTitle'), t('metaDesc')), ...servicePackagesJsonLd(locale, packages)]} />
      <SiteTicker items={t('ticker')} />
      <SiteNav />

      {/* HERO */}
      <section className="hero">
        <div className="container">
          <div className="hero-grid">
            <div>
              <div className="hero-identity">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/avatar.png"
                  alt="Mohammad Najjar"
                  className="hero-avatar"
                  width={48}
                  height={48}
                  loading="eager"
                />
                <div className="hero-identity-text">
                  <div className="hero-tag">
                    <span className="dot" />
                    {t('hero.available')}
                  </div>
                </div>
              </div>

              <div className="hero-mono-caption">
                <span className="hmc-prompt">~$</span> {t('hero.monoCaption')}{' '}
                <span className="hmc-comment">{t('hero.monoComment')}</span>
              </div>

              <h1>
                {t('hero.title1')} <span className="italic">{t('hero.title2')}</span>{' '}
                {t('hero.title3')} <span className="highlight">{t('hero.title4')}</span>
              </h1>
              <p>{t('hero.description')}</p>
              <div className="hero-cta-group">
                <a href={appConfig.contact.cal} target="_blank" rel="noopener noreferrer" className="btn-big">
                  {t('hero.ctaPrimary')} <span className="arrow"><Icon name="arrow-up-right" mirror={false} /></span>
                </a>
                <Link href="/work" className="btn-ghost">
                  <IconText text={t('hero.ctaSecondary')} />
                </Link>
              </div>

              <div className="hero-stack-strip">
                <span className="hss-label">{t('hero.stack')}</span>
                {[
                  { slug: 'laravel',     color: 'FF2D20', name: 'Laravel' },
                  { slug: 'react',       color: '61DAFB', name: 'React' },
                  { slug: 'flutter',     color: '02569B', name: 'Flutter' },
                  { slug: 'kubernetes',  color: '326CE5', name: 'Kubernetes' },
                  { slug: 'docker',      color: '2496ED', name: 'Docker' },
                  { slug: 'mysql',       color: '4479A1', name: 'MySQL' },
                  { slug: 'redis',       color: 'DC382D', name: 'Redis' },
                  { slug: 'typescript',  color: '3178C6', name: 'TypeScript' },
                ].map(tech => (
                  <TechLogo key={tech.slug} src={`/icons/${tech.slug}-${tech.color}.svg`} label={tech.name} size={null} className="hss-logo" />
                ))}
              </div>
            </div>

            <div className="hero-visual">
              <div className="hero-card hero-card-1">
                <div className="hc-label">{t('hero.card1Label')}</div>
                <div className="hc-big">{t('hero.card1Big')}</div>
                <div className="hc-desc">{t('hero.card1Desc')}</div>
              </div>
              <div className="hero-card hero-card-2">
                <div className="hc-label">{t('hero.card2Label')}</div>
                <div className="hc-big">{t('hero.card2Big')}</div>
                <div className="hc-desc">{t('hero.card2Desc')}</div>
              </div>

              <div className="hero-card hero-card-code">
                <div className="hcc-bar">
                  <span className="hcc-dot hcc-dot-r" />
                  <span className="hcc-dot hcc-dot-y" />
                  <span className="hcc-dot hcc-dot-g" />
                  <Link href={'/about' as never} className="hcc-file">~/about.ts</Link>
                </div>
                <pre className="hcc-code" dir="ltr">
                  <code>
                    <span className="cc-key">const</span>{' '}
                    <span className="cc-var">me</span> = {'{'}
                    {'\n'}  role: <span className="cc-str">&apos;architect&apos;</span>,
                    {'\n'}  stack: [<span className="cc-str">&apos;laravel&apos;</span>,{' '}
                    <span className="cc-str">&apos;next.js&apos;</span>,{' '}
                    <span className="cc-str">&apos;livewire&apos;</span>],
                    {'\n'}  ships: <span className="cc-num">120</span>,
                    {'\n'}  leads: <span className="cc-num">11</span>,
                    {'\n'}  available: <span className="cc-key">true</span>,
                    {'\n'}{'}'}
                  </code>
                </pre>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS STRIP */}
      <section className="stats-strip" style={{ padding: '40px 0' }}>
        <div className="stats-row">
          <div className="stat-item">
            <div className="stat-big">6<span className="plus">+</span></div>
            <div className="stat-lbl">{t('stats.yearsLabel')}</div>
          </div>
          <div className="stat-item">
            <div className="stat-big">120<span className="plus">+</span></div>
            <div className="stat-lbl">{t('stats.projectsLabel')}</div>
          </div>
          <div className="stat-item">
            <div className="stat-big">11</div>
            <div className="stat-lbl">{t('stats.engineersLabel')}</div>
          </div>
          <div className="stat-item">
            <div className="stat-big">25k<span className="plus">+</span></div>
            <div className="stat-lbl">{t('stats.followersLabel')}</div>
          </div>
        </div>
      </section>

      {/* PHOTO STRIP */}
      <section className="ph-section" style={{ paddingBottom: 0 }}>
        <div className="container">
          <PhotoStrip ids={['home-dashboard', 'home-hands', 'home-phone']} locale={locale} />
        </div>
      </section>

      {/* SOLUTION ARCHITECTURE SUMMARY */}
      <section id="architect">
        <div className="container">
          <div className="section-intro">
            <div className="section-eyebrow">{tA('eyebrow')}</div>
            <h2 className="section-title">
              {tA('title1')} <span className="serif">{tA('title2')}</span>
            </h2>
            <p className="section-desc">{tA('desc')}</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '24px' }}>
            {architectItems.map(item => (
              <div key={item.title} className="exp-info-card">
                <h3 className="exp-info-title" style={{ marginTop: 0 }}>{item.title}</h3>
                <p className="exp-info-sub">{item.desc}</p>
              </div>
            ))}
          </div>

          <div style={{ marginTop: '32px' }}>
            <Link href="/experience#architect" className="btn-ghost">
              {tA('cta')} <span className="arrow"><Icon name="arrow-up-right" mirror={false} /></span>
            </Link>
          </div>
        </div>
      </section>

      {/* DIGITAL TRANSFORMATION */}
      <DtHome locale={locale} photoId="dubai-aerial" />

      {/* SERVICES */}
      <section id="services">
        <div className="container">
          <div className="section-intro">
            <div className="section-eyebrow">{t('services.eyebrow')}</div>
            <h2 className="section-title">
              {t('services.title1')} <span className="serif">{t('services.title2')}</span>
            </h2>
            <p className="section-desc">{t('services.desc')}</p>
          </div>

          <div className="services-grid">
            {services.map((s, i) => (
              <div key={i} className={`service-block${serviceMeta[i].featured ? ' featured' : ''}`}>
                <div className="service-num">{serviceMeta[i].num}</div>
                <div className="service-icon"><Icon name={serviceMeta[i].icon} size={26} /></div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
                <div className="service-price">
                  {s.priceLabel} <strong>{s.price}</strong>
                </div>
              </div>
            ))}
          </div>
          <p className="services-not-sure">
            {locale === 'ar' ? 'أنظمة لا تتحدث مع بعضها وبيانات في جداول متفرقة؟' : 'Systems that do not talk to each other, and data in spreadsheets?'}{' '}
            <Link href={'/digital-transformation' as never}>{locale === 'ar' ? 'التحول الرقمي في الإمارات والسعودية' : 'Digital transformation in the UAE and Saudi Arabia'}</Link>
          </p>
        </div>
      </section>

      {/* WORK */}
      <section className="work-section" id="work">
        <div className="container">
          <div className="section-intro">
            <div className="section-eyebrow">{t('work.eyebrow')}</div>
            <h2 className="section-title">
              {t('work.title1')} <span className="serif">{t('work.title2')}</span>
            </h2>
            <p className="section-desc">{t('work.desc')}</p>
          </div>

          <div className="work-grid">
            <Link href="/projects/gonsure" className="work-item size-lg featured">
              <div className="work-tag">{locale === 'ar' ? 'تأمين · CRM · مدفوع بالأحداث' : 'Insurance · Event-driven CRM'}</div>
              <h3 className="work-title">GONSURE</h3>
              <p className="work-desc">
                {locale === 'ar'
                  ? 'منصة CRM لدورة حياة التأمين تستقبل أحداث GTM عبر webhooks موقعة HMAC، وتدير الرحلة عبر ٦ مراحل و٣٠ مرحلة فرعية مع حملات متعددة القنوات وتقارير Funnel تشغيلية.'
                  : 'An insurance lifecycle CRM ingesting GTM events through HMAC-verified webhooks, tracking customers across 6 stages and 30 substages with multi-channel campaigns and operational funnel reporting.'}
              </p>
              <div className="work-tech">
                <span>Laravel 11</span><span>Livewire 4</span><span>PostgreSQL</span>
                <span>Webhooks</span><span>Azure DevOps</span><span>CRM</span>
              </div>
              <WorkShot src="/assets/home/gonsure.webp" alt="GONSURE" />
            </Link>

            <Link href="/projects/damin" className="work-item size-md accent">
              <div className="work-tag">{locale === 'ar' ? 'تأمين · إدارة Leads' : 'Insurance · Lead Management'}</div>
              <h3 className="work-title">DAMIN</h3>
              <p className="work-desc">
                {locale === 'ar'
                  ? 'Pipeline متكامل من Contact إلى Issue مع Stage Engine مركزي وحقول JSONB مخصصة وتقارير مالية ولوحات Kanban ثنائية اللغة.'
                  : 'A full lead-management pipeline from Contact to Issue with a central Stage Engine, JSONB custom fields, financial reporting, and bilingual Livewire Kanban boards.'}
              </p>
              <div className="work-tech">
                <span>Laravel 11</span><span>Livewire 4</span><span>PostgreSQL</span>
              </div>
              <WorkShot src="/assets/home/damin.webp" alt="DAMIN" />
            </Link>

            <Link href="/projects/we-publishing" className="work-item size-md lime">
              <div className="work-tag">{locale === 'ar' ? 'تعليم · SaaS متعدد المستأجرين' : 'Education · Multi-tenant SaaS'}</div>
              <h3 className="work-title">WE Publishing</h3>
              <p className="work-desc">
                {locale === 'ar'
                  ? 'تخصيص منصة تعليمية SaaS ببنية قاعدة بيانات لكل مستأجر مع مكتبة كتب رقمية وبوابة طالب ودردشة فورية وترجمة عربية كاملة.'
                  : 'A customized education SaaS with database-per-tenant architecture, digital book delivery, student portal, real-time chat, and full Arabic localization.'}
              </p>
              <div className="work-tech">
                <span>Laravel 10</span><span>Multi-tenant</span><span>Pusher</span>
              </div>
            </Link>

            <Link href="/projects/ucofy" className="work-item size-sm">
              <div className="work-tag">{locale === 'ar' ? 'إنترنت الأشياء' : 'IoT flagship'}</div>
              <h3 className="work-title">UCOFY</h3>
              <p className="work-desc">
                {locale === 'ar'
                  ? 'خمس تطبيقات متكاملة لتتبع دورة حياة زيت الطهي المستعمل في الإمارات.'
                  : 'Five integrated apps for the used cooking oil lifecycle across the UAE.'}
              </p>
              <WorkShot src="/assets/home/ucofy.webp" alt="UCOFY" />
            </Link>

            <Link href="/work" className="work-item size-sm">
              <div className="work-tag">{t('work.seeAllTag')}</div>
              <h3 className="work-title"><IconText text={t('work.seeAllTitle')} /></h3>
              <p className="work-desc">{t('work.seeAllDesc')}</p>
            </Link>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills">
        <div className="container">
          <div className="section-intro">
            <div className="section-eyebrow">{t('skills.eyebrow')}</div>
            <h2 className="section-title">
              {t('skills.title1')} <span className="serif">{t('skills.title2')}</span>
            </h2>
            <p className="section-desc">{t('skills.desc')}</p>
          </div>
          <SkillsGrid />
        </div>
      </section>

      {/* TESTIMONIAL */}
      <section className="testimonial-section" aria-label={t('testimonial.region')}>
        <div className="container">
          <TestimonialSlider
            labels={{
              region: t('testimonial.region'),
              prev: t('testimonial.prev'),
              next: t('testimonial.next'),
              goTo: t.raw('testimonial.goTo') as string,
              readMore: t('testimonial.readMore'),
              readLess: t('testimonial.readLess'),
            }}
            first={
              <p className="quote-big">
                {t('testimonial.quote1')}{' '}
                <em>{t('testimonial.quoteHighlight')}</em>{' '}
                {t('testimonial.quote2')}
              </p>
            }
            firstInitials="JI"
            firstName={t('testimonial.name')}
            firstMeta={t('testimonial.role')}
            slides={linkedinRecommendations.map((r) => ({
              id: r.id,
              paragraphs: r.paragraphs,
              lang: 'en' as const,
              initials: r.name.split(' ').map((w) => w[0]).join(''),
              name: r.name,
              meta: `${t(`testimonial.${r.relation}`)} · ${new Intl.NumberFormat(locale === 'ar' ? 'ar-EG' : 'en', { useGrouping: false }).format(r.year)}`,
            }))}
          />
        </div>
      </section>

      {/* PROCESS */}
      <section id="process">
        <div className="container">
          <div className="section-intro">
            <div className="section-eyebrow">{t('process.eyebrow')}</div>
            <h2 className="section-title">
              {t('process.title1')} <span className="serif">{t('process.title2')}</span> {t('process.title3')}
            </h2>
            <p className="section-desc">{t('process.desc')}</p>
          </div>

          <div className="process-list">
            {processItems.map((row, i) => {
              const n = String(i + 1).padStart(2, '0')
              return (
                <div className="process-row" key={i}>
                  <div className="process-num-big">{n}</div>
                  <div><div className="process-title">{row.t}</div></div>
                  <div className="process-body"><p>{row.d}</p></div>
                  <div className="process-time">{row.time}</div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* MEGA CTA */}
      <section className="mega-cta" id="contact">
        <div className="container mega-cta-content">
          <h2>
            {t('megaCta.title1')}<br />
            {t('megaCta.title2')} <span className="serif">{t('megaCta.title3')}</span>
          </h2>
          <p>{t('megaCta.desc')}</p>
          <Link href="/contact" className="btn-big">
            {t('megaCta.cta')} <span className="arrow"><Icon name="arrow-up-right" mirror={false} /></span>
          </Link>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq">
        <div className="container">
          <div className="section-intro">
            <div className="section-eyebrow">{t('faq.eyebrow')}</div>
            <h2 className="section-title">
              {t('faq.title1')} <span className="serif">{t('faq.title2')}</span>
            </h2>
          </div>

          <FAQAccordion items={faqItems} />
        </div>
      </section>

      <SiteFooter headline="talk" />
    </>
  )
}
