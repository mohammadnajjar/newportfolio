import { getTranslations, setRequestLocale } from 'next-intl/server'
import { JsonLd, absoluteUrl, buildMetadata, personRef } from '@/lib/seo'
import { appConfig } from '@/config/app.config'
import SiteTicker from '@/modules/common/SiteTicker'
import SiteNav from '@/modules/common/SiteNav'
import SiteFooter from '@/modules/common/SiteFooter'
import BlogHub from '@/modules/blog/BlogHub'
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
  const mailHref = `mailto:${appConfig.contact.email}?subject=${encodeURIComponent(t('newsletter.mailSubject'))}`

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

      <header className="page-header">
        <div className="container">
          <div className="eyebrow">{t('header.eyebrow')}</div>
          <h1>{t('header.title1')}<br />{t('header.title2')} <span className="serif">{t('header.title3')}</span></h1>
          <p>{t('desc')}</p>
        </div>
      </header>

      <BlogHub posts={posts} mailHref={mailHref} />

      <SiteFooter headline="talk" />
    </>
  )
}
