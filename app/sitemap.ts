import type { MetadataRoute } from 'next'
import { getProjectDetails } from '@/lib/projects'
import { getBlogPostBodies } from '@/lib/blog-posts'
import { readGlossaryFiles } from '@/lib/glossary'
import { routing } from '@/lib/i18n/routing'
import { absoluteUrl, languageAlternates, toIsoDate } from '@/lib/seo'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = ['', 'about', 'work', 'services', 'process', 'experience', 'blog', 'faq', 'contact', 'tools', 'tools/zatca-qr', 'tools/e-invoicing-readiness-check', 'tools/arabic-rtl-text-fixer']
  const projectPaths = Object.keys(getProjectDetails('en')).map(slug => `projects/${slug}`)

  // Only blog posts carry a real publish date; other pages omit lastModified
  // rather than reporting the build time as a fake modification date.
  const entries: Array<{ path: string; lastModified?: string }> = [
    ...staticPaths.map(path => ({ path })),
    ...projectPaths.map(path => ({ path })),
    ...Object.entries(getBlogPostBodies('en')).map(([slug, post]) => ({
      path: `blog/${slug}`,
      lastModified: toIsoDate(post.date),
    })),
    { path: 'glossary' },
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
