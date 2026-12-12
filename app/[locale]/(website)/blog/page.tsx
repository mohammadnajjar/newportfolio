import { getTranslations, setRequestLocale } from 'next-intl/server'
import { JsonLd, absoluteUrl, buildMetadata, personRef } from '@/lib/seo'
import { appConfig } from '@/config/app.config'
import SiteTicker from '@/modules/common/SiteTicker'
import SiteNav from '@/modules/common/SiteNav'
import SiteFooter from '@/modules/common/SiteFooter'
import BlogList from '@/modules/blog/BlogList'
import { getBlogPosts } from '@/lib/blog-posts'

interface PageProps {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: PageProps) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'blogPage' })
  return buildMetadata({ locale, path: 'blog', title: t('metaTitle'), description: t('metaDesc') })
}

export default async function BlogPage({ params }: PageProps) {
  const { locale } = await params
  setRequestLocale(locale)
  const t = await getTranslations('blogPage')

  const posts = getBlogPosts(locale)
  const featured = posts.find(p => p.featured)!
  const others = posts.filter(p => !p.featured)

  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Blog',
          url: absoluteUrl(locale, 'blog'),
          name: t('metaTitle'),
          inLanguage: locale,
          author: personRef(),
          blogPost: posts.map(p => ({ '@type': 'BlogPosting', headline: p.title, url: absoluteUrl(locale, `blog/${p.slug}`) })),
        }}
      />
      <SiteTicker items={t('ticker')} />
      <SiteNav active="blog" />

      <BlogList featured={featured} posts={others} />

      <section style={{ paddingTop: 0 }}>
        <div className="container">
          <div style={{ padding: '48px', border: '2px solid var(--ink)', borderRadius: '24px', background: 'var(--paper-dark)', textAlign: 'center' }}>
            <div className="section-eyebrow" style={{ marginBottom: '12px' }}>{t('newsletter.eyebrow')}</div>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(28px, 4vw, 44px)', fontWeight: 900, letterSpacing: '-0.03em', marginBottom: '14px' }}>
              {t('newsletter.title1')} <span style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontWeight: 400 }}>{t('newsletter.title2')}</span>
            </h3>
            <p style={{ fontSize: '16px', color: 'var(--ink-soft)', maxWidth: '520px', margin: '0 auto 24px' }}>
              {t('newsletter.desc')}
            </p>
            {/* A static site has no backend to store sign-ups, so subscribing opens a
                prefilled email instead of a form that silently goes nowhere. */}
            <a
              href={`mailto:${appConfig.contact.email}?subject=${encodeURIComponent(t('newsletter.mailSubject'))}`}
              className="btn-big"
              style={{ padding: '14px 28px', fontSize: '15px' }}
            >
              {t('newsletter.subscribe')} <span className="arrow">↗</span>
            </a>
          </div>
        </div>
      </section>

      <SiteFooter headline="talk" />
    </>
  )
}
