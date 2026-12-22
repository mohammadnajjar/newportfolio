/**
 * Glossary terms stored as files in content/glossary/<slug>.json, one file per
 * term with English and Arabic side by side.
 *
 * Each term is a short, citable definition page at /glossary/<slug>/. The
 * loader validates every file at build time: missing fields, titles over 60
 * characters, meta descriptions over 160, and links to terms or blog posts
 * that do not exist all fail the build instead of shipping a broken page.
 */
import fs from 'node:fs'
import path from 'node:path'
import { appConfig } from '@/config/app.config'
import { readContentPostFiles } from './content-posts'
import { earliestDate, firstAdded, lastChanged, latestDate, sharedLayoutDate } from './git-dates'

export type GlossaryCategory = 'ai' | 'einvoicing' | 'integration' | 'architecture'

export interface GlossaryLocale {
  term: string
  alternateNames: string[]
  /** 'What is X?' / 'ما هو X؟', used as the h1 and the start of the page title. */
  titleQuestion: string
  metaDescription: string
  /** Answer-first definition, 1-2 sentences, at most 50 words. */
  shortDefinition: string
  body: string
}

export interface GlossaryFile {
  slug: string
  category: GlossaryCategory
  /** ISO date of the last meaningful edit. */
  updated: string
  /** ISO date the term was first published (set by the loader from git history). */
  published?: string
  relatedTerms: string[]
  relatedPosts: string[]
  sources: { title: string; url: string }[]
  en: GlossaryLocale
  ar: GlossaryLocale
}

export type GlossaryTerm = Omit<GlossaryFile, 'en' | 'ar'> & GlossaryLocale

/** Display order of the index groups. */
export const GLOSSARY_CATEGORIES: GlossaryCategory[] = ['architecture', 'integration', 'einvoicing', 'ai']

export const GLOSSARY_CATEGORY_LABELS: Record<GlossaryCategory, { en: string; ar: string }> = {
  architecture: { en: 'Architecture and SaaS', ar: 'البنية المعمارية وSaaS' },
  integration: { en: 'Integration and ERP', ar: 'التكامل وأنظمة ERP' },
  einvoicing: { en: 'E-invoicing', ar: 'الفوترة الإلكترونية' },
  ai: { en: 'AI and agents', ar: 'الذكاء الاصطناعي والوكلاء' },
}

const CONTENT_DIR = path.join(process.cwd(), 'content', 'glossary')
const TITLE_MAX = 60
const META_MAX = 160
const LOCALE_FIELDS: (keyof GlossaryLocale)[] = ['term', 'titleQuestion', 'metaDescription', 'shortDefinition', 'body']

const TITLE_TAIL = { en: ' Definition and examples', ar: ' تعريف وشرح مبسط' }
// Must match the title template in app/[locale]/layout.tsx.
const TEMPLATE_SUFFIX = { en: ` | ${appConfig.author.name}`, ar: ' | محمد نجار' }

/**
 * Page title for a term. Uses the site template (adds the author name) only
 * when the result still fits in 60 characters; otherwise the title is absolute.
 */
export function glossaryTitle(locale: string, titleQuestion: string): { title: string; absolute: boolean } {
  const l = locale === 'ar' ? 'ar' : 'en'
  const title = `${titleQuestion}${TITLE_TAIL[l]}`
  return { title, absolute: title.length + TEMPLATE_SUFFIX[l].length > TITLE_MAX }
}

function validate(files: GlossaryFile[]): void {
  const slugs = new Set(files.map(f => f.slug))
  const posts = new Set(readContentPostFiles().map(p => p.slug))
  const errors: string[] = []
  for (const f of files) {
    if (!GLOSSARY_CATEGORIES.includes(f.category)) errors.push(`${f.slug}: unknown category "${f.category}"`)
    if (!f.sources?.length) errors.push(`${f.slug}: needs at least one source`)
    if (!f.relatedPosts?.length) errors.push(`${f.slug}: needs at least one related blog post`)
    for (const s of f.relatedTerms ?? []) if (!slugs.has(s)) errors.push(`${f.slug}: related term "${s}" does not exist`)
    for (const s of f.relatedPosts ?? []) if (!posts.has(s)) errors.push(`${f.slug}: related post "${s}" is not a published post`)
    for (const l of ['en', 'ar'] as const) {
      const loc = f[l]
      if (!loc) { errors.push(`${f.slug}: missing ${l}`); continue }
      for (const k of LOCALE_FIELDS) if (!loc[k]) errors.push(`${f.slug}.${l}: missing ${k}`)
      if (glossaryTitle(l, loc.titleQuestion).title.length > TITLE_MAX) errors.push(`${f.slug}.${l}: title over ${TITLE_MAX} characters`)
      if (loc.metaDescription.length > META_MAX) errors.push(`${f.slug}.${l}: meta description over ${META_MAX} characters`)
      if (loc.shortDefinition.split(/\s+/).length > 50) errors.push(`${f.slug}.${l}: short definition over 50 words`)
    }
  }
  if (errors.length) throw new Error(`Invalid glossary content:\n${errors.join('\n')}`)
}

let cache: GlossaryFile[] | null = null

export function readGlossaryFiles(): GlossaryFile[] {
  if (cache) return cache
  if (!fs.existsSync(CONTENT_DIR)) return (cache = [])
  const files = fs
    .readdirSync(CONTENT_DIR)
    .filter(f => f.endsWith('.json'))
    .map(f => JSON.parse(fs.readFileSync(path.join(CONTENT_DIR, f), 'utf8')) as GlossaryFile)
  validate(files)
  // `updated` moves forward to the last git commit that changed the term file; `published` is the commit that added it.
  for (const f of files) {
    const file = `content/glossary/${f.slug}.json`
    f.updated = latestDate(f.updated, lastChanged(file), sharedLayoutDate()) ?? f.updated
    f.published = earliestDate(firstAdded(file), f.updated)
  }
  return (cache = files)
}

/** All terms in one locale, sorted by term name in that locale. */
export function getGlossaryTerms(locale: string): GlossaryTerm[] {
  const l = locale === 'ar' ? 'ar' : 'en'
  return readGlossaryFiles()
    .map(({ en, ar, ...rest }) => ({ ...rest, ...(l === 'ar' ? ar : en) }))
    .sort((a, b) => a.term.localeCompare(b.term, l))
}

export function getGlossaryTerm(locale: string, slug: string): GlossaryTerm | undefined {
  return getGlossaryTerms(locale).find(t => t.slug === slug)
}
