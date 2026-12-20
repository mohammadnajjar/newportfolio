'use client'

import { useMemo, useState } from 'react'
import { useTranslations } from 'next-intl'
import { Article, ArrowDown, Scales, Wrench } from '@phosphor-icons/react'
import { Link } from '@/lib/i18n/navigation'
import type { BlogPostMeta } from '@/lib/blog-posts'
import { postKind, type PostKind } from '@/lib/blog-kind'

/**
 * Blog listing: the newest post large and the next four beside it (so what is new is obvious), then every post
 * in one grid, newest first, with one row of topic filters. Replaces the per-topic sections, which repeated
 * the same layout eight times and hid the newest post.
 */

const PAGE = 9
const NEW_DAYS = 7

function KindIcon({ kind }: { kind: PostKind }) {
  const props = { size: 15, 'aria-hidden': true as const }
  if (kind === 'tutorial') return <Wrench {...props} />
  if (kind === 'comparison') return <Scales {...props} />
  return <Article {...props} />
}

function isNew(iso?: string): boolean {
  if (!iso) return false
  return Date.now() - new Date(iso + 'T00:00:00').getTime() < NEW_DAYS * 86400000
}

export default function BlogIndex({ posts }: { posts: BlogPostMeta[] }) {
  const t = useTranslations('blogPage')
  const [topic, setTopic] = useState('all')
  const [shown, setShown] = useState(PAGE)

  const sorted = useMemo(
    () => [...posts].sort((a, b) => (b.isoDate ?? '').localeCompare(a.isoDate ?? '')),
    [posts],
  )
  const [lead, ...next] = sorted
  const side = next.slice(0, 4)

  const filters = (t.raw('filters') as { id: string; label: string }[])
    .map(f => ({ ...f, count: f.id === 'all' ? sorted.length : sorted.filter(p => p.filterTags.includes(f.id)).length }))
    .filter(f => f.count > 0)
  const list = topic === 'all' ? sorted : sorted.filter(p => p.filterTags.includes(topic))

  const kindLabel = (p: BlogPostMeta) => t(`hub.types.${postKind(p)}One`)

  if (!lead) return null

  return (
    <>
      <section className="bi-latest" aria-labelledby="bi-latest-title">
        <div className="container">
          <h2 id="bi-latest-title" className="bi-heading">{t('index.latest')}</h2>
          <div className="bi-latest-grid">
            <Link href={`/blog/${lead.slug}`} className="bi-lead">
              <div className="bi-lead-media">
                {lead.image && <img src={lead.image} alt="" width={1600} height={900} decoding="async" fetchPriority="high" />}
              </div>
              <div className="bi-lead-body">
                <div className="bi-meta">
                  {isNew(lead.isoDate) && <span className="bi-new">{t('index.new')}</span>}
                  <span className="bi-kind"><KindIcon kind={postKind(lead)} /> {kindLabel(lead)}</span>
                  <time dateTime={lead.isoDate}>{lead.date}</time>
                </div>
                <h3>{lead.title}</h3>
                <p>{lead.excerpt}</p>
                <span className="bi-read">{t('readPost')}</span>
              </div>
            </Link>

            <ol className="bi-side">
              {side.map(p => (
                <li key={p.slug}>
                  <Link href={`/blog/${p.slug}`} className="bi-side-item">
                    {p.image && <img src={p.image} alt="" width={1600} height={900} loading="lazy" decoding="async" />}
                    <div>
                      <div className="bi-meta">
                        {isNew(p.isoDate) && <span className="bi-new">{t('index.new')}</span>}
                        <time dateTime={p.isoDate}>{p.date}</time>
                      </div>
                      <h3>{p.title}</h3>
                    </div>
                  </Link>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="bi-all" aria-labelledby="bi-all-title">
        <div className="container">
          <h2 id="bi-all-title" className="bi-heading">{t('index.all')}</h2>
          <div className="bi-filters" role="group" aria-label={t('index.filterBy')}>
            {filters.map(f => (
              <button
                key={f.id}
                type="button"
                className={`bi-filter${topic === f.id ? ' on' : ''}`}
                aria-pressed={topic === f.id}
                onClick={() => { setTopic(f.id); setShown(PAGE) }}
              >
                {f.label} <span className="bi-count">{f.count}</span>
              </button>
            ))}
          </div>

          <div className="bi-grid">
            {/* Every post is in the server HTML so crawlers reach it; cards past "show more" are only hidden. */}
            {list.map((p, i) => (
              <Link key={p.slug} href={`/blog/${p.slug}`} className="bi-card" hidden={i >= shown}>
                <div className="bi-card-media">
                  {p.image && <img src={p.image} alt="" width={1600} height={900} loading="lazy" decoding="async" />}
                </div>
                <div className="bi-meta">
                  {isNew(p.isoDate) && <span className="bi-new">{t('index.new')}</span>}
                  <span className="bi-kind"><KindIcon kind={postKind(p)} /> {kindLabel(p)}</span>
                  <time dateTime={p.isoDate}>{p.date}</time>
                </div>
                <h3>{p.title}</h3>
                <p>{p.excerpt}</p>
                <span className="bi-time">{p.readTime}</span>
              </Link>
            ))}
          </div>

          {list.length > shown && (
            <div className="bi-more-wrap">
              <button type="button" className="bi-more" onClick={() => setShown(s => s + PAGE)}>
                {t('index.more', { count: list.length - shown })} <ArrowDown size={16} aria-hidden />
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
