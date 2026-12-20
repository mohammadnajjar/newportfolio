/**
 * Blog post accessors. The posts themselves live in content/blog/<slug>.json
 * and are read by lib/content-posts.ts; this file keeps the types and the
 * locale-aware functions the pages use.
 */
import { getContentPosts } from './content-posts'

export interface TOCEntry {
  id: string
  label: string
}

export interface BlogPostMeta {
  slug: string
  title: string
  excerpt: string
  category: string
  /** Display date, e.g. '24 Jul 2026' (parsed by toIsoDate in lib/seo). */
  date: string
  readTime: string
  tone?: '' | 'tone-accent' | 'tone-lime' | 'tone-ink' | 'tone-blue' | 'tone-paper'
  thumbLabel: string
  filterTags: string[]
  tags: string[]
  featured?: boolean
  published?: boolean
  /** Cover image under /public (1600x900), when the post has one. */
  image?: string
  /** ISO publish date (YYYY-MM-DD), for sorting newest first. */
  isoDate?: string
}

export interface BlogPostFull extends BlogPostMeta {
  lead: string
  toc: TOCEntry[]
  body: string // HTML body
  faq: { q: string; a: string }[]
  /** Search-result title when `title` is over 60 characters. */
  seoTitle?: string
  /** Search snippet, at most 155 characters. */
  metaDescription?: string
  /** ISO publish date and last refresh date. */
  isoDate?: string
  isoUpdated?: string
  sources?: { title: string; url: string }[]
  bodyLang?: 'en' | 'ar'
}

function toFull(locale: string): BlogPostFull[] {
  return getContentPosts(locale).map(p => ({
    slug: p.slug,
    title: p.title,
    excerpt: p.excerpt,
    category: p.category,
    date: p.date,
    readTime: p.readTime,
    tone: p.tone,
    thumbLabel: p.thumbLabel,
    filterTags: p.filterTags,
    tags: p.tags,
    featured: p.featured,
    image: p.image,
    published: p.published,
    lead: p.lead,
    toc: p.toc,
    body: p.body,
    faq: p.faq,
    seoTitle: p.seoTitle,
    metaDescription: p.metaDescription,
    isoDate: p.isoDate,
    isoUpdated: p.isoUpdated,
    sources: p.sources,
    bodyLang: p.bodyLang,
  }))
}

/** Listing metadata, featured first, then newest first. */
export function getBlogPosts(locale: string): BlogPostMeta[] {
  return toFull(locale).map(p => ({
    slug: p.slug,
    title: p.title,
    excerpt: p.excerpt,
    category: p.category,
    date: p.date,
    readTime: p.readTime,
    tone: p.tone,
    thumbLabel: p.thumbLabel,
    filterTags: p.filterTags,
    tags: p.tags,
    featured: p.featured,
    image: p.image,
    isoDate: p.isoDate,
    published: p.published,
  }))
}

/** Full posts keyed by slug, in listing order. */
export function getBlogPostBodies(locale: string): Record<string, BlogPostFull> {
  return Object.fromEntries(toFull(locale).map(p => [p.slug, p]))
}
