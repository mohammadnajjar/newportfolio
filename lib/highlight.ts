import { createHighlighter, type Highlighter } from 'shiki'

/**
 * Syntax colours for code blocks in post HTML, done on the server at build time (no client JavaScript).
 * Posts store code as <pre><code class="language-xxx">escaped text</code></pre>; each block is replaced
 * by Shiki's coloured <pre>. Unknown or missing languages render as plain text.
 */

const THEME = 'github-dark-default'
// Every language the posts use today (content/blog/*.json). Others fall back to plain text.
const LANGS = ['php', 'bash', 'ts', 'tsx', 'js', 'go', 'json', 'rust', 'sql', 'yaml', 'markdown', 'ini', 'css', 'xml', 'toml', 'nginx', 'dockerfile', 'csv']

let highlighter: Promise<Highlighter> | null = null
const getHighlighter = () => (highlighter ??= createHighlighter({ themes: [THEME], langs: LANGS }))

const decode = (s: string) =>
  s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#0?39;/g, "'").replace(/&amp;/g, '&')

const BLOCK = /<pre\b[^>]*>\s*<code(?:\s+class="language-([\w+-]+)")?[^>]*>([\s\S]*?)<\/code>\s*<\/pre>/g

export async function highlightHtml(html: string): Promise<string> {
  if (!html || !html.includes('<pre')) return html
  const h = await getHighlighter()
  const loaded = new Set(h.getLoadedLanguages())
  return html.replace(BLOCK, (_match, lang: string | undefined, code: string) => {
    const l = lang && loaded.has(lang) ? lang : 'text'
    // Code always reads left to right, also on Arabic pages.
    return h.codeToHtml(decode(code).replace(/\n$/, ''), { lang: l, theme: THEME }).replace('<pre ', '<pre dir="ltr" ')
  })
}
