import { setRequestLocale } from 'next-intl/server'
import { Link } from '@/lib/i18n/navigation'
import { SiteTicker, SiteNav, SiteFooter } from '@/modules/common'
import { isolateLatin } from '@/lib/bidi'
import { GLOSSARY_CATEGORIES, GLOSSARY_CATEGORY_LABELS, getGlossaryTerms } from '@/lib/glossary'
import { JsonLd, absoluteUrl, breadcrumbJsonLd, buildMetadata, webPageJsonLd } from '@/lib/seo'
import { Icon } from '@/modules/icons'
import { PhotoBanner } from '@/modules/common/PhotoBlocks'

interface PageProps {
  params: Promise<{ locale: string }>
}

const COPY = {
  en: {
    metaTitle: 'Technical glossary: SaaS, ERP and AI terms',
    metaDesc: 'Plain definitions of the terms behind SaaS, ERP integration, AI agents and GCC e-invoicing: multi-tenancy, MCP, PINT AE, idempotency, SAP S/4HANA and more.',
    ticker: 'GLOSSARY | SAAS | ERP INTEGRATION | AI AGENTS | E-INVOICING | ARCHITECTURE',
    eyebrow: 'Glossary',
    title1: 'Technical terms,',
    title2: 'defined plainly.',
    desc: 'Short definitions of the terms that come up when building SaaS, integrating an ERP, adding AI agents or meeting e-invoicing rules in the GCC. Each one links to a longer article.',
    jumpTo: 'Topics',
    home: 'Home',
    setName: 'Mohammad Najjar technical glossary',
  },
  ar: {
    metaTitle: 'قاموس المصطلحات التقنية: SaaS وERP',
    metaDesc: 'تعريفات واضحة لمصطلحات SaaS وتكامل أنظمة ERP ووكلاء الذكاء الاصطناعي والفوترة الإلكترونية في الخليج: تعدد المستأجرين وMCP وPINT AE وSAP S/4HANA وغيرها.',
    ticker: 'قاموس المصطلحات | SAAS | تكامل ERP | وكلاء الذكاء الاصطناعي | الفوترة الإلكترونية | البنية المعمارية',
    eyebrow: 'قاموس المصطلحات',
    title1: 'مصطلحات تقنية،',
    title2: 'بتعريف واضح.',
    desc: 'تعريفات قصيرة للمصطلحات التي تظهر عند بناء منتجات SaaS وربط أنظمة ERP وإضافة وكلاء الذكاء الاصطناعي والالتزام بالفوترة الإلكترونية في الخليج. كل مصطلح يقود إلى مقال أطول.',
    jumpTo: 'المواضيع',
    home: 'الرئيسية',
    setName: 'قاموس المصطلحات التقنية لمحمد نجار',
  },
}

export async function generateMetadata({ params }: PageProps) {
  const { locale } = await params
  const c = COPY[locale === 'ar' ? 'ar' : 'en']
  return buildMetadata({ locale, path: 'glossary', title: c.metaTitle, description: c.metaDesc })
}

export default async function GlossaryIndexPage({ params }: PageProps) {
  const { locale } = await params
  setRequestLocale(locale)
  const l = locale === 'ar' ? 'ar' : 'en'
  const c = COPY[l]
  const terms = getGlossaryTerms(locale)
  const bidi = (s: string) => (l === 'ar' ? isolateLatin(s) : s)
  const setUrl = absoluteUrl(locale, 'glossary')

  const termSetLd = {
    '@context': 'https://schema.org',
    '@type': 'DefinedTermSet',
    '@id': `${setUrl}#termset`,
    name: c.setName,
    description: c.metaDesc,
    url: setUrl,
    inLanguage: locale,
    hasDefinedTerm: terms.map(t => ({
      '@type': 'DefinedTerm',
      name: t.term,
      description: t.shortDefinition,
      url: absoluteUrl(locale, `glossary/${t.slug}`),
    })),
  }
  const breadcrumbLd = breadcrumbJsonLd(locale, [
    [c.home, ''],
    [c.eyebrow, 'glossary'],
  ])

  const groups = GLOSSARY_CATEGORIES.map(cat => ({
    id: cat,
    label: GLOSSARY_CATEGORY_LABELS[cat][l],
    items: terms.filter(t => t.category === cat),
  })).filter(g => g.items.length > 0)

  return (
    <>
      <JsonLd data={[termSetLd, breadcrumbLd, webPageJsonLd(locale, 'glossary', c.metaTitle, c.metaDesc, 'CollectionPage')]} />
      <SiteTicker items={c.ticker} />
      <SiteNav />

      <header className="page-header">
        <div className="container">
          <div className="eyebrow">{c.eyebrow}</div>
          <h1>{c.title1}<br /><span className="serif">{c.title2}</span></h1>
          <p>{bidi(c.desc)}</p>
        </div>
      </header>

      <PhotoBanner id="glossary-mug" locale={locale} slim />

      <section>
        <div className="container">
          <div className="faq-layout">
            <aside className="faq-sidebar">
              <h4>{c.jumpTo}</h4>
              {groups.map(g => (
                <a key={g.id} href={`#${g.id}`}>{g.label}</a>
              ))}
            </aside>

            <div>
              {groups.map(g => (
                <div key={g.id} className="faq-group" id={g.id}>
                  <h2 className="faq-group-title" style={{ marginBottom: '20px' }}>{bidi(g.label)}</h2>
                  <ul style={{ listStyle: 'none', padding: 0, margin: 0, borderTop: '2px solid var(--ink)' }}>
                    {g.items.map(t => (
                      <li key={t.slug} style={{ borderBottom: '1px solid var(--ink-mute)', padding: '20px 0' }}>
                        <Link
                          href={`/glossary/${t.slug}` as never}
                          style={{ fontFamily: 'var(--font-display)', fontSize: '22px', fontWeight: 800, letterSpacing: '-0.02em', color: 'var(--ink)', textDecoration: 'none' }}
                        >
                          {bidi(t.term)} <Icon name="arrow-right" style={{ color: 'var(--accent)' }} />
                        </Link>
                        <p style={{ marginTop: '8px', fontSize: '16px', lineHeight: 1.6, color: 'var(--ink-soft)', maxWidth: '720px' }}>
                          {bidi(t.shortDefinition)}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <SiteFooter headline="talk" />
    </>
  )
}
