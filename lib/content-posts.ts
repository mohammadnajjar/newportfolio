/**
 * Posts stored as files in content/blog/<slug>.json.
 *
 * This is where the radar (radar/, .claude/skills/najjar-radar) writes new
 * articles, so new posts never need code changes. Older posts still live in
 * lib/blog-posts.ts; both sources are merged there.
 *
 * Only files with "status": "published" reach the site. Drafts stay in the
 * repo for review. The format is documented in radar/README.md and checked by
 * `npm run radar:check`.
 */
import fs from 'node:fs'
import path from 'node:path'
import type { BlogPostFull, TOCEntry } from './blog-posts'

export interface ContentPostLocale {
  title: string
  excerpt: string
  metaDescription: string
  category: string
  thumbLabel: string
  tags: string[]
  lead: string
  toc: TOCEntry[]
  body: string
  faq: { q: string; a: string }[]
}

export interface ContentPostFile {
  slug: string
  status: 'draft' | 'published'
  /** ISO date, e.g. 2026-12-11 */
  date: string
  readMinutes: number
  tone?: BlogPostFull['tone']
  filterTags: string[]
  featured?: boolean
  targetKeyword: { en: string; ar: string }
  sources: { title: string; url: string }[]
  /** Internal note on what real work the post is based on. Never rendered. */
  basedOn?: string[]
  en: ContentPostLocale
  ar: ContentPostLocale
}

export type ContentPost = BlogPostFull & { metaDescription: string; sources: { title: string; url: string }[] }

const CONTENT_DIR = path.join(process.cwd(), 'content', 'blog')
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

/** 2026-12-11 -> '11 Dec 2026', the display format the older posts use. */
function displayDate(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number)
  return `${String(d).padStart(2, '0')} ${MONTHS[m - 1]} ${y}`
}

let cache: ContentPostFile[] | null = null

export function readContentPostFiles(): ContentPostFile[] {
  if (cache) return cache
  if (!fs.existsSync(CONTENT_DIR)) return (cache = [])
  cache = fs
    .readdirSync(CONTENT_DIR)
    .filter(f => f.endsWith('.json'))
    .map(f => JSON.parse(fs.readFileSync(path.join(CONTENT_DIR, f), 'utf8')) as ContentPostFile)
    .filter(p => p.status === 'published')
    .sort((a, b) => b.date.localeCompare(a.date))
  return cache
}

export function getContentPosts(locale: string): ContentPost[] {
  const isAr = locale === 'ar'
  return readContentPostFiles().map(file => {
    const l = isAr ? file.ar : file.en
    return {
      slug: file.slug,
      title: l.title,
      excerpt: l.excerpt,
      metaDescription: l.metaDescription,
      category: l.category,
      date: displayDate(file.date),
      readTime: isAr ? `${file.readMinutes} دقيقة قراءة` : `${file.readMinutes} min read`,
      tone: file.tone ?? '',
      thumbLabel: l.thumbLabel,
      filterTags: file.filterTags,
      tags: l.tags,
      featured: false,
      lead: l.lead,
      toc: l.toc,
      body: l.body,
      faq: l.faq,
      sources: file.sources,
    }
  })
}
