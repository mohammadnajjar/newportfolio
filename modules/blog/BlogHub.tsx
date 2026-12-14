'use client'

import { useMemo, useState } from 'react'
import { useTranslations } from 'next-intl'
import { ArrowUpRight, Article, Envelope, Scales, Wrench } from '@phosphor-icons/react'
import { Link } from '@/lib/i18n/navigation'
import type { BlogPostMeta } from '@/lib/blog-posts'
import { postKind, type PostKind as Kind } from '@/lib/blog-kind'

/**
 * The blog as a resource hub: a sticky side panel (group by topic or by type, jump links, subscribe card)
 * and one section per group, each with a featured post and the latest cards. "See all" opens the whole group.
 */

type Group = { id: string; title: string; desc: string; posts: BlogPostMeta[] }

// A post sits in one topic section: the first of these it is tagged with (architecture is the catch-all).
const TOPIC_ORDER = ['ai', 'integration', 'laravel', 'flutter', 'performance', 'leadership', 'saas', 'architecture'] as const
const CARDS_PER_GROUP = 3

function KindIcon({ kind }: { kind: Kind }) {
  const props = { size: 16, weight: 'regular' as const, 'aria-hidden': true }
  if (kind === 'tutorial') return <Wrench {...props} />
  if (kind === 'comparison') return <Scales {...props} />
  return <Article {...props} />
}

export default function BlogHub({ posts, mailHref }: { posts: BlogPostMeta[]; mailHref: string }) {
  const t = useTranslations('blogPage')
  const [mode, setMode] = useState<'topic' | 'type'>('topic')
  const [open, setOpen] = useState<string | null>(null)

  const filters = t.raw('filters') as { id: string; label: string }[]
  const topicLabel = (id: string) => filters.find(f => f.id === id)?.label ?? id

  const groups = useMemo<Group[]>(() => {
    if (mode === 'type') {
      return (['tutorial', 'comparison', 'article'] as Kind[])
        .map(k => ({ id: k, title: t(`hub.types.${k}`), desc: t(`hub.typeDesc.${k}`), posts: posts.filter(p => postKind(p) === k) }))
        .filter(g => g.posts.length)
    }
    return TOPIC_ORDER.map(id => ({
      id,
      title: id === 'saas' ? 'SaaS' : topicLabel(id),
      desc: t(`hub.topicDesc.${id}`),
      posts: posts.filter(p => TOPIC_ORDER.find(tag => p.filterTags.includes(tag)) === id),
    })).filter(g => g.posts.length)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, posts])

  return (
    <section className="hub">
      <div className="container hub-layout">
        <aside className="hub-side" aria-label={t('hub.jumpTo')}>
          <div className="hub-toggle" role="tablist">
            {(['topic', 'type'] as const).map(m => (
              <button key={m} type="button" role="tab" aria-selected={mode === m} className={mode === m ? 'on' : ''}
                onClick={() => { setMode(m); setOpen(null) }}>
                {t(m === 'topic' ? 'hub.byTopic' : 'hub.byType')}
              </button>
            ))}
          </div>
          <div className="hub-jump-label">{t('hub.jumpTo')}</div>
          <nav className="hub-jump">
            {groups.map(g => <a key={g.id} href={`#hub-${g.id}`}>{g.title}</a>)}
          </nav>
          <div className="hub-subscribe">
            <div className="hub-subscribe-head"><Envelope size={18} aria-hidden /> {t('newsletter.eyebrow')}</div>
            <p>{t('newsletter.desc')}</p>
            <a href={mailHref} className="hub-subscribe-btn">{t('newsletter.subscribe')} <ArrowUpRight size={14} aria-hidden /></a>
          </div>
        </aside>

        <div className="hub-main">
          {groups.map((g, gi) => {
            const [lead, ...rest] = g.posts
            const expanded = open === g.id
            const cards = expanded ? rest : rest.slice(0, CARDS_PER_GROUP)
            return (
              <section key={`${mode}-${g.id}`} id={`hub-${g.id}`} className={`hub-group${gi ? '' : ' first'}`}>
                <header className="hub-group-head">
                  <h2>{g.title}</h2>
                  <div>
                    <p>{g.desc}</p>
                    {rest.length > CARDS_PER_GROUP && (
                      <button type="button" className="hub-more" onClick={() => setOpen(expanded ? null : g.id)} aria-expanded={expanded}>
                        {expanded ? t('hub.showLess') : t('hub.seeAll', { count: g.posts.length })} <ArrowUpRight size={14} aria-hidden />
                      </button>
                    )}
                  </div>
                </header>

                <Link href={`/blog/${lead.slug}`} className="hub-feature">
                  <div className="hub-feature-media">
                    {lead.image ? <img src={lead.image} alt="" width={1600} height={900} loading={gi ? 'lazy' : 'eager'} decoding="async" /> : <span>{lead.thumbLabel}</span>}
                  </div>
                  <div className="hub-feature-body">
                    <div className="hub-kind"><KindIcon kind={postKind(lead)} /> {t(`hub.types.${postKind(lead)}One`)}</div>
                    <h3>{lead.title}</h3>
                    <p>{lead.excerpt}</p>
                    <span className="hub-read">{t('readPost')}</span>
                  </div>
                </Link>

                {cards.length > 0 && (
                  <div className="hub-cards">
                    {cards.map(p => {
                      const kind = postKind(p)
                      return (
                        <Link key={p.slug} href={`/blog/${p.slug}`} className="hub-card">
                          <div className="hub-card-top">
                            <span className="hub-kind"><KindIcon kind={kind} /> {t(`hub.types.${kind}One`)}</span>
                            <span className="hub-date">{p.date}</span>
                          </div>
                          {p.image && <div className="hub-card-media"><img src={p.image} alt="" width={1600} height={900} loading="lazy" decoding="async" /></div>}
                          <h3>{p.title}</h3>
                          <p>{p.excerpt}</p>
                          <div className="hub-tags">
                            {p.filterTags.filter(tag => tag !== 'tutorials' && tag !== 'comparisons').slice(0, 2).map(tag => (
                              <span key={tag}>{tag === 'saas' ? 'SaaS' : topicLabel(tag)}</span>
                            ))}
                            <span className="hub-time">{p.readTime}</span>
                          </div>
                        </Link>
                      )
                    })}
                  </div>
                )}
              </section>
            )
          })}
        </div>
      </div>
    </section>
  )
}
