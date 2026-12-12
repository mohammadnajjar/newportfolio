import { getAppsAndSaaS, getProjectDetails, getWebsites } from '@/lib/projects'

export const dynamic = 'force-static'

/**
 * Public, read-only snapshot of the portfolio cards and case-study basics in both languages.
 * Read by the radar dashboard (najjar-radar) to show current values before editing.
 * Same information as the Work and project pages.
 */
export function GET() {
  const pick = (locale: 'en' | 'ar') => {
    const details = getProjectDetails(locale)
    const card = (p: ReturnType<typeof getAppsAndSaaS>[number]) => ({
      slug: p.slug,
      title: p.title,
      shortTitle: p.shortTitle,
      category: p.category,
      description: p.description,
      badge: p.badge,
      tone: p.tone,
      tags: p.tags,
      image: p.image,
      summary: details[p.slug]?.summary,
      role: details[p.slug]?.role,
      year: details[p.slug]?.year,
      duration: details[p.slug]?.duration,
      liveUrl: details[p.slug]?.liveUrl,
    })
    return { featured: getAppsAndSaaS(locale).map(card), websites: getWebsites(locale).map(card) }
  }
  return Response.json({ generatedAt: new Date().toISOString(), en: pick('en'), ar: pick('ar') })
}
