import { setRequestLocale } from 'next-intl/server'
import { JsonLd, absoluteUrl, breadcrumbJsonLd, buildMetadata, webPageJsonLd } from '@/lib/seo'
import { Link } from '@/lib/i18n/navigation'
import SiteNav from '@/modules/common/SiteNav'
import SiteFooter from '@/modules/common/SiteFooter'
import { TOOLS, toolsIndexCopy } from '@/data/tools'
import { Icon } from '@/modules/icons'
import { PhotoBanner } from '@/modules/common/PhotoBlocks'

interface PageProps {
  params: Promise<{ locale: string }>
}

const lang = (locale: string) => (locale === 'ar' ? 'ar' : 'en')

export async function generateMetadata({ params }: PageProps) {
  const { locale } = await params
  const c = toolsIndexCopy[lang(locale)]
  return buildMetadata({ locale, path: 'tools', title: c.metaTitle, description: c.metaDesc })
}

export default async function ToolsPage({ params }: PageProps) {
  const { locale } = await params
  setRequestLocale(locale)
  const l = lang(locale)
  const c = toolsIndexCopy[l]

  const listLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: TOOLS.map((tool, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: tool[l].name,
      url: absoluteUrl(locale, `tools/${tool.slug}`),
    })),
  }

  return (
    <>
      <JsonLd data={[listLd, breadcrumbJsonLd(locale, [[c.crumbHome, ''], [c.crumbTools, 'tools']]), webPageJsonLd(locale, 'tools', c.metaTitle, c.metaDesc, 'CollectionPage')]} />
      <SiteNav />

      <header className="page-header">
        <div className="container">
          <h1>
            {c.title1} <span className="serif">{c.title2}</span>
          </h1>
          <p>{c.desc}</p>
        </div>
      </header>

      <PhotoBanner id="tools-laptop" locale={locale} slim />

      <section>
        <div className="container">
          <div className="zq-tools-list">
            {TOOLS.map(tool => (
              <Link key={tool.slug} href={`/tools/${tool.slug}` as never} className="zq-tool-card">
                <span className="zq-tool-tag" dir="ltr">{tool.tag}</span>
                <h2>{tool[l].name}</h2>
                <p>{tool[l].desc}</p>
                <span className="zq-tool-open">
                  {c.open} <span className="arrow"><Icon name="arrow-right" mirror={false} /></span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <SiteFooter />
    </>
  )
}
