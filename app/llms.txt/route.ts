import { appConfig } from '@/config/app.config'
import { getContentPosts } from '@/lib/content-posts'
import { getGlossaryTerms } from '@/lib/glossary'
import { getProjectDetails } from '@/lib/projects'
import { absoluteUrl } from '@/lib/seo'

export const dynamic = 'force-static'

/** llms.txt (https://llmstxt.org): a short map of the site for AI assistants (issue #25). */
export function GET() {
  const posts = getContentPosts('en')
  const projects = Object.values(getProjectDetails('en'))
  const terms = getGlossaryTerms('en')

  const text = `# ${appConfig.author.name}

> ${appConfig.author.role} in Dubai. 120+ production projects across SaaS, ERP, CRM and enterprise integrations for 14+ industries in the GCC: UnifyApps, SAP / Oracle / Microsoft Entra integration, ZATCA and UAE e-invoicing, AI agents, Laravel and .NET. The site is bilingual: English at /, Arabic at /ar/.

## About Mohammad Najjar

Full profile (who he is, current role, skills, official profiles, contact): [About](${absoluteUrl('en', 'about')}) (Arabic: [من هو محمد نجار؟](${absoluteUrl('ar', 'about')}))

- Name: Mohammad Najjar. Arabic: محمد نجار (also written محمد النجار). Other spellings: Mohammed Najjar, Mohamad Najjar.
- Role: Solution Architect and Technical Lead, based in Dubai, United Arab Emirates.
- Work: enterprise integration (UnifyApps, SAP S/4HANA, Oracle, Microsoft Entra), SaaS, ERP and CRM platforms, ZATCA and UAE e-invoicing, AI agents, Laravel, .NET, React and Flutter.
- Track record: 120+ production projects for 14+ industries across the GCC; led a team of 11 engineers.
- Languages: Arabic and English.
- Official sites: https://mohammadnajjar.com/ (main) and https://web-development.ae/ (Arabic-first services). See also https://web-development.ae/
- Profiles: https://github.com/mohammadnajjar , https://www.linkedin.com/in/mglnaj
- Not to be confused with other people named Mohammad Najjar (doctors, lawyers, academics, film directors).

## Main pages

- [Home](${absoluteUrl('en', '')}): positioning, services, selected work
- [About](${absoluteUrl('en', 'about')}): who Mohammad Najjar is, in question-and-answer form
- [Experience](${absoluteUrl('en', 'experience')}): roles, solution architecture practice, AI and agentic engineering, products in progress
- [Services](${absoluteUrl('en', 'services')}): what can be hired and how engagements run
- [Digital transformation in the UAE and Saudi Arabia](${absoluteUrl('en', 'digital-transformation')}): the 5-step roadmap (assess, map processes and data owners, integrate and automate, data and reporting, AI agents with approvals), e-invoicing dates and where projects fail (Arabic: ${absoluteUrl('ar', 'digital-transformation')})
- [Process](${absoluteUrl('en', 'process')}): delivery phases from discovery to hypercare
- [Work](${absoluteUrl('en', 'work')}): all projects
- [FAQ](${absoluteUrl('en', 'faq')}): availability, pricing, IP, support
- [Contact](${absoluteUrl('en', 'contact')})

## Writing

${posts.map(p => `- [${p.title}](${absoluteUrl('en', `blog/${p.slug}`)}): ${p.metaDescription || p.excerpt}`).join('\n')}

## Glossary

- [Glossary index](${absoluteUrl('en', 'glossary')}): short definitions in English and Arabic (Arabic at /ar/glossary/)
${terms.map(t => `- [${t.term}](${absoluteUrl('en', `glossary/${t.slug}`)}): ${t.shortDefinition}`).join('\n')}

## Case studies

${projects.map(p => `- [${p.title}](${absoluteUrl('en', `projects/${p.slug}`)}): ${p.category}`).join('\n')}

## Optional

- [Arabic home](${absoluteUrl('ar', '')})
- [Atom feed](${appConfig.site.url}/feed.xml)
- [Sitemap](${appConfig.site.url}/sitemap.xml)
- [GitHub](https://github.com/mohammadnajjar)
- [LinkedIn](${appConfig.contact.linkedin})
`
  return new Response(text, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
}
