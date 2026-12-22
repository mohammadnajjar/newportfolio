/**
 * Blog posts stored as files in content/blog/<slug>.json, one file per post.
 *
 * Every post lives here, so adding or editing a post never needs a code
 * change. lib/blog-posts.ts is a thin layer on top of this loader.
 *
 * Only files with "status": "published" reach the site. Drafts stay in the
 * repo for review.
 */
import fs from 'node:fs'
import path from 'node:path'
import type { BlogPostFull, TOCEntry } from './blog-posts'
import { lastChanged, latestDate, sharedLayoutDate } from './git-dates'

export interface ContentPostLocale {
  title: string
  /** Optional <title> for search results, at most 60 characters with the keyword first; the h1 stays `title`. */
  seoTitle?: string
  excerpt: string
  metaDescription: string
  category: string
  thumbLabel: string
  tags: string[]
  lead: string
  toc: TOCEntry[]
  body: string
  faq: { q: string; a: string }[]
  /** Set on `ar` while the body is still the English HTML awaiting translation. */
  bodyIsEnglish?: boolean
}

export interface ContentPostFile {
  slug: string
  status: 'draft' | 'published'
  /** ISO date, e.g. 2026-12-11 */
  date: string
  /** ISO date of the last meaningful refresh; defaults to date */
  updated?: string
  readMinutes: number
  tone?: BlogPostFull['tone']
  filterTags: string[]
  featured?: boolean
  /** Cover image under /public, e.g. /blog/<slug>.webp (1600x900). */
  image?: string
  targetKeyword: { en: string; ar: string }
  sources: { title: string; url: string }[]
  /** Internal note on what real work the post is based on. Never rendered. */
  basedOn?: string[]
  en: ContentPostLocale
  ar: ContentPostLocale
}

export type ContentPost = BlogPostFull & {
  metaDescription: string
  sources: { title: string; url: string }[]
  isoDate: string
  isoUpdated: string
  /** Language the body HTML is written in (an Arabic page may still carry the English body). */
  bodyLang: 'en' | 'ar'
}

const CONTENT_DIR = path.join(process.cwd(), 'content', 'blog')
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

/** 2026-12-11 -> '11 Dec 2026', the display format toIsoDate() parses back. */
function displayDate(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number)
  return `${String(d).padStart(2, '0')} ${MONTHS[m - 1]} ${y}`
}

const AR_DATE = new Intl.DateTimeFormat('ar-AE', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
const arabicDate = (iso: string) => AR_DATE.format(new Date(iso + 'T00:00:00Z'))

let cache: ContentPostFile[] | null = null

/** Published post files, featured first, then newest first (the live listing order). */
export function readContentPostFiles(): ContentPostFile[] {
  if (cache) return cache
  if (!fs.existsSync(CONTENT_DIR)) return (cache = [])
  cache = fs
    .readdirSync(CONTENT_DIR)
    .filter(f => f.endsWith('.json'))
    .map(f => JSON.parse(fs.readFileSync(path.join(CONTENT_DIR, f), 'utf8')) as ContentPostFile)
    .filter(p => p.status === 'published')
    .sort((a, b) => Number(!!b.featured) - Number(!!a.featured) || b.date.localeCompare(a.date))
  return cache
}

export function getContentPosts(locale: string): ContentPost[] {
  const isAr = locale === 'ar'
  return readContentPostFiles().map(file => {
    const l = isAr ? file.ar : file.en
    return {
      slug: file.slug,
      title: l.title,
      seoTitle: l.seoTitle,
      excerpt: l.excerpt,
      metaDescription: l.metaDescription,
      category: l.category,
      // Arabic pages show an Arabic date ("٢٠ ديسمبر ٢٠٢٦"); the English display date stays parseable by toIsoDate.
      date: isAr ? arabicDate(file.date) : displayDate(file.date),
      readTime: isAr ? `${file.readMinutes} دقيقة قراءة` : `${file.readMinutes} min read`,
      tone: file.tone ?? '',
      thumbLabel: l.thumbLabel,
      filterTags: file.filterTags,
      tags: l.tags,
      featured: !!file.featured,
      image: file.image,
      published: true,
      lead: l.lead,
      toc: l.toc,
      body: l.body,
      faq: l.faq,
      sources: file.sources,
      isoDate: file.date,
      // Last refresh: the file's own `updated`, or the last git commit that changed the post file if later.
      isoUpdated: latestDate(file.updated || file.date, lastChanged(`content/blog/${file.slug}.json`), sharedLayoutDate()) ?? file.date,
      bodyLang: isAr && !l.bodyIsEnglish ? 'ar' : 'en',
    }
  })
}
