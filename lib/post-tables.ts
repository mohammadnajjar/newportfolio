/**
 * Post tables, readable on a phone: each <table> is wrapped in a scroll container, and every body cell gets
 * data-label = its column header, so the CSS can show each row as a card ("opensky: MIT") on small screens.
 * The first column (the row's own name) gets the class row-head. Done on the server, no client JavaScript.
 */
const strip = (s: string) => s.replace(/<[^>]+>/g, '').replace(/"/g, '&quot;').trim()

export function enhanceTables(html: string): string {
  if (!html || !html.includes('<table')) return html
  return html.replace(/<table\b[\s\S]*?<\/table>/gi, table => {
    const headRow = table.match(/<thead\b[\s\S]*?<tr\b[^>]*>([\s\S]*?)<\/tr>/i)
    const headers = headRow ? [...headRow[1].matchAll(/<t[hd]\b[^>]*>([\s\S]*?)<\/t[hd]>/gi)].map(m => strip(m[1])) : []
    const body = table.replace(/<tbody\b[^>]*>([\s\S]*?)<\/tbody>/i, tbody =>
      tbody.replace(/<tr\b([^>]*)>([\s\S]*?)<\/tr>/gi, (_r, trAttrs: string, cells: string) => {
        let i = 0
        const out = cells.replace(/<(t[hd])\b([^>]*)>/gi, (_c, tag: string, attrs: string) => {
          const label = headers[i] ?? ''
          const cls = i === 0 ? ' class="row-head"' : ''
          i++
          return `<${tag}${attrs}${cls}${label ? ` data-label="${label}"` : ''}>`
        })
        return `<tr${trAttrs}>${out}</tr>`
      }),
    )
    return `<div class="table-wrap">${body.replace('<table', '<table class="post-table"')}</div>`
  })
}
