import { execFileSync } from 'node:child_process'

/**
 * Honest page dates from git history, read at build time (the server builds from a full clone).
 * A date is the commit date (YYYY-MM-DD) of a real change to the files that render the page.
 * When git is not available the helpers return undefined: never the build date.
 */

const memo = new Map<string, string | undefined>()

/** Paths are passed literally: route folders like [locale] and (website) are not globs. */
const literal = (files: string[]) => files.map(f => `:(literal)${f}`)

function gitDates(args: string[]): string[] {
  const key = args.join('\u0000')
  if (memo.has(key)) return memo.get(key) ? memo.get(key)!.split('\n') : []
  let out: string | undefined
  try {
    out = execFileSync('git', ['log', '--format=%cs', ...args], { cwd: process.cwd(), encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim() || undefined
  } catch {
    out = undefined
  }
  memo.set(key, out)
  return out ? out.split('\n') : []
}

const ISO = /^\d{4}-\d{2}-\d{2}$/

/** Latest of the given ISO dates (undefined entries ignored). */
export function latestDate(...dates: Array<string | undefined>): string | undefined {
  return dates.filter((d): d is string => !!d && ISO.test(d)).sort().pop()
}

/** Earliest of the given ISO dates (undefined entries ignored). */
export function earliestDate(...dates: Array<string | undefined>): string | undefined {
  return dates.filter((d): d is string => !!d && ISO.test(d)).sort()[0]
}

/** Date of the last commit that changed any of the files. */
export function lastChanged(...files: string[]): string | undefined {
  return gitDates(['-1', '--', ...literal(files)])[0]
}

/** Date of the first commit that added any of the files. */
export function firstAdded(...files: string[]): string | undefined {
  return gitDates(['--diff-filter=A', '--', ...literal(files)]).pop()
}

/** Date of the first commit whose diff added the given text (a slug) to the files. */
export function firstMention(text: string, ...files: string[]): string | undefined {
  return gitDates([`-S${text}`, '--', ...literal(files)]).pop()
}

/** The locale messages file and shared data every page reads its copy from. */
export const MESSAGE_FILES = ['data/messages/en.json', 'data/messages/ar.json']

/**
 * Layout components whose text and links render on every page (header nav, footer link block and
 * the "aligned with" footer links). A change to them changes the visible content of every page, so
 * their last commit counts toward each page's dateModified. Styling, tracking and widgets do not.
 */
export const SHARED_LAYOUT_FILES = ['modules/common/SiteFooter.tsx', 'modules/common/AlignedWith.tsx', 'modules/common/SiteNav.tsx']

/** Date of the last commit that changed the shared layout text and links. */
export function sharedLayoutDate(): string | undefined {
  return lastChanged(...SHARED_LAYOUT_FILES)
}

/** Page route source for a path under app/[locale]/(website). '' = home. */
export function routeFile(route: string): string {
  return `app/[locale]/(website)/${route ? `${route}/` : ''}page.tsx`
}

/** datePublished / dateModified for a static page: its route file plus the given data files. */
export function pageDates(route: string, ...dataFiles: string[]): { datePublished?: string; dateModified?: string } {
  const files = [routeFile(route), ...dataFiles]
  return { datePublished: firstAdded(routeFile(route)), dateModified: latestDate(lastChanged(...files), sharedLayoutDate()) }
}

const PROJECT_DATA = ['lib/projects.ts', 'content/projects.json']

/**
 * Case studies carry a year range, not a publish date, so their dates come from git history:
 * datePublished = first commit that added the project's slug to the project data,
 * dateModified = last commit that changed the project data, its screenshots or the page.
 */
export function projectDates(slug: string): { datePublished?: string; dateModified?: string } {
  const datePublished = firstMention(slug, ...PROJECT_DATA)
  const dateModified = latestDate(lastChanged(...PROJECT_DATA, `public/assets/projects/${slug}`, routeFile('projects/[slug]'), ...MESSAGE_FILES), sharedLayoutDate())
  return { datePublished, dateModified: dateModified ?? datePublished }
}

/** Files that render each static page (besides its route file and the messages), by path. */
const STATIC_PAGE_DATA: Record<string, string[]> = {
  '': ['config/app.config.ts', 'lib/projects.ts', 'content/projects.json', 'modules/experience/SkillsGrid.tsx', 'modules/faq/FAQAccordion.tsx'],
  about: ['data/about/index.ts', 'config/app.config.ts'],
  work: ['lib/projects.ts', 'content/projects.json', 'modules/work/WorkFilter.tsx'],
  services: ['modules/services/TechStack.tsx'],
  'digital-transformation': [],
  process: [],
  experience: ['data/about/index.ts', 'modules/experience/SkillsGrid.tsx'],
  blog: ['content/blog', 'modules/blog/BlogIndex.tsx', 'modules/blog/BlogList.tsx'],
  faq: ['modules/faq/FAQAccordion.tsx'],
  contact: ['modules/contact/ContactForm.tsx', 'config/app.config.ts'],
  tools: ['data/tools/index.ts'],
  'tools/zatca-qr': ['data/tools/zatca-qr.ts', 'modules/tools/ZatcaQrTool.tsx'],
  'tools/e-invoicing-readiness-check': ['data/tools/e-invoicing-readiness-check.ts', 'modules/tools/EinvoiceReadinessCheck.tsx'],
  'tools/arabic-rtl-text-fixer': ['data/tools/arabic-rtl-text-fixer.ts', 'modules/tools/RtlTextFixer.tsx'],
  glossary: ['content/glossary'],
}

/** datePublished / dateModified of a static page (path without locale, '' = home). */
export function staticPageDates(path: string): { datePublished?: string; dateModified?: string } {
  return pageDates(path, ...MESSAGE_FILES, ...(STATIC_PAGE_DATA[path] ?? []))
}
