import type { MetadataRoute } from 'next'
import { getProjectDetails } from '@/lib/projects'
import { getBlogPostBodies } from '@/lib/blog-posts'
import { readGlossaryFiles } from '@/lib/glossary'
import { routing } from '@/lib/i18n/routing'
import { absoluteUrl, languageAlternates, toIsoDate } from '@/lib/seo'
import { projectDates, staticPageDates } from '@/lib/git-dates'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = ['', 'about', 'work', 'services', 'digital-transformation', 'process', 'experience', 'blog', 'faq', 'contact', 'tools', 'tools/zatca-qr', 'tools/e-invoicing-readiness-check', 'tools/arabic-rtl-text-fixer']
  const projectPaths = Object.keys(getProjectDetails('en')).map(slug => `projects/${slug}`)

  // lastModified is the last real change (post `updated` or git history of the page's files),
  // never the build time.
  const entries: Array<{ path: string; lastModified?: string }> = [
    ...staticPaths.map(path => ({ path, lastModified: staticPageDates(path).dateModified })),
    ...projectPaths.map(path => ({ path, lastModified: projectDates(path.replace('projects/', '')).dateModified })),
    ...Object.entries(getBlogPostBodies('en')).map(([slug, post]) => ({
      path: `blog/${slug}`,
      lastModified: post.isoUpdated || toIsoDate(post.date),
    })),
    { path: 'glossary', lastModified: staticPageDates('glossary').dateModified },
    ...readGlossaryFiles().map(term => ({ path: `glossary/${term.slug}`, lastModified: term.updated })),
  ]

  return routing.locales.flatMap(locale =>
    entries.map(({ path, lastModified }) => ({
      url: absoluteUrl(locale, path),
      ...(lastModified ? { lastModified } : {}),
      alternates: { languages: languageAlternates(path, true) },
    })),
  )
}
