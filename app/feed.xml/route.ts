import { appConfig } from '@/config/app.config'
import { getContentPosts } from '@/lib/content-posts'
import { absoluteUrl } from '@/lib/seo'

export const dynamic = 'force-static'

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

/** Atom feed with every published post in both languages (issue #25). */
export function GET() {
  const base = appConfig.site.url
  const entries = (['en', 'ar'] as const).flatMap(locale =>
    getContentPosts(locale).map(p => ({ ...p, locale, url: absoluteUrl(locale, `blog/${p.slug}`) })),
  )
  const updated = entries.reduce((max, e) => (e.isoUpdated > max ? e.isoUpdated : max), '1970-01-01')

  const xml = `<?xml version="1.0" encoding="utf-8"?>
<feed xmlns="http://www.w3.org/2005/Atom">
  <title>${esc(appConfig.author.name)}: writing on architecture, integration and AI</title>
  <subtitle>${esc(appConfig.site.description)}</subtitle>
  <link href="${base}/feed.xml" rel="self" type="application/atom+xml"/>
  <link href="${base}/blog/" rel="alternate" type="text/html"/>
  <id>${base}/</id>
  <updated>${updated}T00:00:00Z</updated>
  <author><name>${esc(appConfig.author.name)}</name><uri>${base}/</uri></author>
${entries
  .map(
    e => `  <entry xml:lang="${e.locale}">
    <title>${esc(e.title)}</title>
    <link href="${e.url}" rel="alternate" type="text/html" hreflang="${e.locale}"/>
    <id>${e.url}</id>
    <published>${e.isoDate}T00:00:00Z</published>
    <updated>${e.isoUpdated}T00:00:00Z</updated>
    <category term="${esc(e.category)}"/>
    <summary>${esc(e.metaDescription || e.excerpt)}</summary>
  </entry>`,
  )
  .join('\n')}
</feed>
`
  return new Response(xml, { headers: { 'Content-Type': 'application/atom+xml; charset=utf-8' } })
}
