import { notFound } from 'next/navigation'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import { Link } from '@/lib/i18n/navigation'
import { SiteTicker, SiteNav, SiteFooter } from '@/modules/common'
import { BlogTOC } from '@/modules/blog'
import PostMeta from '@/modules/blog/PostMeta'
import { postKind } from '@/lib/blog-kind'
import { FAQAccordion } from '@/modules/faq'
import { isolateLatin, isolateLatinHtml } from '@/lib/bidi'
import { highlightHtml } from '@/lib/highlight'
import { enhanceTables } from '@/lib/post-tables'
import { getBlogPostBodies, getBlogPosts } from '@/lib/blog-posts'
import { JsonLd, PERSON_ID, absoluteUrl, breadcrumbJsonLd, buildMetadata, personRef, toIsoDate } from '@/lib/seo'
import { appConfig } from '@/config/app.config'
import { Icon, IconText } from '@/modules/icons'

interface PageProps {
  params: Promise<{ slug: string; locale: string }>
}

export function generateStaticParams() {
  return Object.keys(getBlogPostBodies('en')).map(slug => ({ slug }))
}

export async function generateMetadata({ params }: PageProps) {
  const { slug, locale } = await params
  const post = getBlogPostBodies(locale)[slug]
  if (!post) return {}
  return buildMetadata({
    locale,
    path: `blog/${slug}`,
    title: post.seoTitle || post.title,
    description: post.metaDescription || post.excerpt,
    type: 'article',
    publishedTime: post.isoDate || publishedDate(slug),
    modifiedTime: post.isoUpdated || post.isoDate || publishedDate(slug),
    ...(post.image ? { image: { url: post.image, width: 1600, height: 900, alt: post.title } } : {}),
  })
}

/** Dates are parsed from the English copy so localized date strings never break ISO output. */
function publishedDate(slug: string): string | undefined {
  const en = getBlogPostBodies('en')[slug]
  return en ? toIsoDate(en.date) : undefined
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug, locale } = await params
  setRequestLocale(locale)
  const post = getBlogPostBodies(locale)[slug]
  if (!post) notFound()
  const t = await getTranslations('blogPage.post')
  const tHub = await getTranslations('blogPage.hub')
  const kind = postKind(post)

  // Related: posts sharing the most topics with this one, newest first among equals.
  const shared = (tags: string[]) => tags.filter(tag => tag !== 'tutorials' && post.filterTags.includes(tag)).length
  const related = getBlogPosts(locale)
    .filter(p => p.slug !== slug)
    .sort((a, b) => shared(b.filterTags) - shared(a.filterTags) || (b.isoDate ?? '').localeCompare(a.isoDate ?? ''))
    .slice(0, 2)

  const published = post.isoDate || publishedDate(slug)
  const modified = post.isoUpdated || published
  const postUrl = absoluteUrl(locale, `blog/${slug}`)
  const articleLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.metaDescription || post.excerpt,
    inLanguage: locale,
    url: postUrl,
    mainEntityOfPage: postUrl,
    image: `${appConfig.site.url}${post.image || '/og-card.png'}`,
    ...(published ? { datePublished: published, dateModified: modified } : {}),
    ...(post.sources?.length ? { citation: post.sources.map(s => s.url) } : {}),
    author: personRef(),
    publisher: { '@id': PERSON_ID },
  }
  const tNav = await getTranslations('nav')
  const breadcrumbLd = breadcrumbJsonLd(locale, [
    [locale === 'ar' ? 'الرئيسية' : 'Home', ''],
    [tNav('blog'), 'blog'],
    [post.title, `blog/${slug}`],
  ])

  // Arabic pages: isolate Latin runs so quotes and punctuation stay in place (display only, not metadata).
  const ar = locale === 'ar' && post.bodyLang !== 'en'
  const bidi = (s: string) => (ar ? isolateLatin(s) : s)
  const bodyHtml = enhanceTables(await highlightHtml(ar ? isolateLatinHtml(post.body) : post.body))
  const tocItems = ar ? post.toc.map(i => ({ ...i, label: isolateLatin(i.label) })) : post.toc
  const faqItems = ar ? post.faq.map(f => ({ ...f, q: isolateLatin(f.q), a: isolateLatin(f.a) })) : post.faq

  return (
    <>
      <JsonLd data={[articleLd, breadcrumbLd]} />
      <SiteTicker items={`${t('tickerBy')} · ${post.category.toUpperCase()} | ${post.readTime.toUpperCase()} | ${t('tickerAuthor')}`} />
      <SiteNav active="blog" />

      <header className="post-head">
        <div className="container post-head-grid">
          <div className="post-head-main">
            <Link href={'/blog' as never} className="project-back"><IconText text={t('back')} /></Link>
            <h1>{bidi(post.title)}</h1>
            <p className="lead">{bidi(post.lead)}</p>
          </div>
          <PostMeta
            labels={t.raw('meta') as never}
            category={post.category}
            kind={kind}
            kindLabel={tHub(`types.${kind}One`)}
            date={post.date}
            isoDate={published}
            readTime={post.readTime}
          />
        </div>
      </header>

      <section className="post-body-section">
        <div className="container">
          <div className="post-layout">
            <BlogTOC items={tocItems} title={t('meta.contents')} />

            <article className="blog-article">
              {post.image && (
                <figure className="blog-cover">
                  <img src={post.image} alt={post.title} width={1600} height={900} fetchPriority="high" decoding="async" />
                </figure>
              )}
              {/* Older posts may still carry the English body on the Arabic page (issue #26); mark its language for browsers and search engines. */}
              <div
                lang={post.bodyLang && post.bodyLang !== locale ? post.bodyLang : undefined}
                dir={post.bodyLang === 'en' && locale === 'ar' ? 'ltr' : undefined}
                dangerouslySetInnerHTML={{ __html: bodyHtml }}
              />

              {post.sources && post.sources.length > 0 && (
                <div className="blog-sources">
                  <h2 id="sources">{locale === 'ar' ? 'المصادر' : 'Sources'}</h2>
                  <ul>
                    {post.sources.map(s => (
                      <li key={s.url} dir="auto">
                        <a href={s.url} target="_blank" rel="noopener noreferrer">{s.title}</a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="blog-tags">
                {post.tags.map(tag => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>

              <div className="author-card">
                <div className="author-avatar">MN</div>
                <div className="author-body">
                  <div className="name">Mohammad Najjar</div>
                  <div className="bio">{t('authorBio')}</div>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section style={{ background: 'var(--paper-dark)', borderTop: '2px solid var(--ink)', borderBottom: '2px solid var(--ink)' }}>
        <div className="container">
          <div className="section-eyebrow">{t('faqEyebrow')}</div>
          <h2 className="section-title" style={{ marginBottom: '32px' }}>
            {t('faqTitle1')} <span className="serif">{t('faqTitle2')}</span>
          </h2>
          <FAQAccordion items={faqItems} />
        </div>
      </section>

      <section className="mega-cta">
        <div className="container">
          <h2>
            {t('ctaTitle1')}<br /><span className="serif">{t('ctaTitle2')}</span>
          </h2>
          <p>{t('ctaDesc')}</p>
          <Link href="/contact" className="btn-big on-dark">
            {t('ctaBtn')} <span className="arrow"><Icon name="arrow-up-right" mirror={false} /></span>
          </Link>
        </div>
      </section>

      {related.length > 0 && (
        <section>
          <div className="container">
            <div className="section-eyebrow">{t('relatedEyebrow')}</div>
            <h2 className="section-title" style={{ marginBottom: '32px' }}>
              {t('relatedTitle1')} <span className="serif">{t('relatedTitle2')}</span>
            </h2>
            <div className="blog-grid">
              {related.map(p => (
                <Link key={p.slug} href={(p.published ? `/blog/${p.slug}` : '#') as never} className="blog-card">
                  <div className={`blog-thumb${p.image ? ' has-image' : p.tone ? ` ${p.tone}` : ''}`}>
                    {p.image ? <img src={p.image} alt="" width={1600} height={900} loading="lazy" decoding="async" /> : p.thumbLabel}
                  </div>
                  <div className="blog-body">
                    <div className="blog-meta">
                      <span className="cat">{p.category}</span>
                      <span className="dot"></span>
                      {p.isoDate ? <time dateTime={p.isoDate}>{p.date}</time> : <span>{p.date}</span>}
                    </div>
                    <h3>{p.title}</h3>
                    <p>{p.excerpt}</p>
                    <div className="blog-read">
                      Read · {p.readTime.replace(' read', '')} <Icon name="arrow-right" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <SiteFooter headline="talk" />
    </>
  )
}
