#!/usr/bin/env node
/**
 * Monthly search report from Google Search Console -> radar/reports/<YYYY-MM>.md
 *
 * Needs a Google Cloud service account with read access to the Search Console
 * property (add its email as a user in Search Console, "Restricted" is enough):
 *   GSC_SERVICE_ACCOUNT_JSON   the service account key JSON (the whole file content), or
 *   GSC_SERVICE_ACCOUNT_FILE   path to that file (outside the repo)
 *   GSC_SITE                   property, default "sc-domain:mohammadnajjar.com"
 *
 * Usage: node radar/report.mjs [--days 28] [--month 2026-12]
 * No dependencies: signs the OAuth JWT with node:crypto.
 */
import crypto from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const args = process.argv.slice(2)
const arg = (name, fallback) => (args.includes(name) ? args[args.indexOf(name) + 1] : fallback)
const DAYS = Number(arg('--days', 28))
const SITE = process.env.GSC_SITE || 'sc-domain:mohammadnajjar.com'
const SCOPE = 'https://www.googleapis.com/auth/webmasters.readonly'

function serviceAccount() {
  const raw = process.env.GSC_SERVICE_ACCOUNT_JSON
    || (process.env.GSC_SERVICE_ACCOUNT_FILE && fs.readFileSync(process.env.GSC_SERVICE_ACCOUNT_FILE, 'utf8'))
  if (!raw) {
    console.error('Set GSC_SERVICE_ACCOUNT_JSON or GSC_SERVICE_ACCOUNT_FILE (see the header of this file).')
    process.exit(2)
  }
  return JSON.parse(raw)
}

async function accessToken(sa) {
  const b64 = o => Buffer.from(JSON.stringify(o)).toString('base64url')
  const now = Math.floor(Date.now() / 1000)
  const unsigned = `${b64({ alg: 'RS256', typ: 'JWT' })}.${b64({ iss: sa.client_email, scope: SCOPE, aud: 'https://oauth2.googleapis.com/token', iat: now, exp: now + 3600 })}`
  const signature = crypto.createSign('RSA-SHA256').update(unsigned).sign(sa.private_key).toString('base64url')
  const res = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion: `${unsigned}.${signature}` }),
  })
  if (!res.ok) throw new Error(`token: ${res.status} ${await res.text()}`)
  return (await res.json()).access_token
}

const iso = d => d.toISOString().slice(0, 10)

async function query(token, body) {
  const url = `https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(SITE)}/searchAnalytics/query`
  const res = await fetch(url, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ type: 'web', rowLimit: 1000, ...body }),
  })
  if (!res.ok) throw new Error(`searchAnalytics: ${res.status} ${await res.text()}`)
  return (await res.json()).rows || []
}

function window(offsetDays) {
  // Search Console data lags ~3 days.
  const end = new Date(Date.now() - (3 + offsetDays) * 864e5)
  const start = new Date(end.getTime() - (DAYS - 1) * 864e5)
  return { startDate: iso(start), endDate: iso(end) }
}

const n = x => Math.round(x).toLocaleString('en-US')
const pos = x => x.toFixed(1)
const pct = x => `${(x * 100).toFixed(1)}%`
const delta = (a, b) => (b ? `${a >= b ? '+' : ''}${n(a - b)}` : 'new')

async function main() {
  const token = await accessToken(serviceAccount())
  const cur = window(0)
  const prev = window(DAYS)

  const [pagesNow, pagesPrev, queriesNow, queriesPrev, total] = await Promise.all([
    query(token, { ...cur, dimensions: ['page'] }),
    query(token, { ...prev, dimensions: ['page'] }),
    query(token, { ...cur, dimensions: ['query', 'page'] }),
    query(token, { ...prev, dimensions: ['query'] }),
    query(token, { ...cur }),
  ])

  const prevPage = new Map(pagesPrev.map(r => [r.keys[0], r]))
  const prevQuery = new Map(queriesPrev.map(r => [r.keys[0], r]))
  const t = total[0] || { clicks: 0, impressions: 0, ctr: 0, position: 0 }

  const kwFile = path.join(ROOT, 'radar', 'keywords.json')
  const tracked = fs.existsSync(kwFile) ? JSON.parse(fs.readFileSync(kwFile, 'utf8')).keywords : []

  const L = [
    `# Search report ${arg('--month', cur.endDate.slice(0, 7))}`,
    '',
    `Property \`${SITE}\`, ${cur.startDate} to ${cur.endDate} (${DAYS} days), compared with the ${DAYS} days before.`,
    '',
    '| Clicks | Impressions | CTR | Avg. position |',
    '|---|---|---|---|',
    `| ${n(t.clicks)} | ${n(t.impressions)} | ${pct(t.ctr)} | ${pos(t.position)} |`,
    '',
    '## Pages',
    '',
    '| Page | Clicks | Δ | Impressions | Δ | Position |',
    '|---|---|---|---|---|---|',
    ...pagesNow.slice(0, 30).map(r => {
      const p = prevPage.get(r.keys[0])
      return `| ${r.keys[0].replace(/^https?:\/\/[^/]+/, '')} | ${n(r.clicks)} | ${delta(r.clicks, p?.clicks)} | ${n(r.impressions)} | ${delta(r.impressions, p?.impressions)} | ${pos(r.position)} |`
    }),
    '',
    '## Quick wins: queries at positions 8-20 (refresh these pages, issue #34)',
    '',
    '| Query | Page | Impressions | Position |',
    '|---|---|---|---|',
    ...queriesNow.filter(r => r.position >= 8 && r.position <= 20 && r.impressions >= 5)
      .sort((a, b) => b.impressions - a.impressions).slice(0, 20)
      .map(r => `| ${r.keys[0]} | ${r.keys[1].replace(/^https?:\/\/[^/]+/, '')} | ${n(r.impressions)} | ${pos(r.position)} |`),
    '',
    '## Rising queries',
    '',
    ...queriesNow.map(r => ({ r, p: prevQuery.get(r.keys[0]) }))
      .filter(({ r, p }) => r.impressions - (p?.impressions || 0) >= 10)
      .sort((a, b) => (b.r.impressions - (b.p?.impressions || 0)) - (a.r.impressions - (a.p?.impressions || 0)))
      .slice(0, 15)
      .map(({ r, p }) => `- ${r.keys[0]}: ${n(r.impressions)} impressions (${delta(r.impressions, p?.impressions)}), position ${pos(r.position)}`),
    '',
    '## Tracked keywords (radar/keywords.json)',
    '',
    '| Keyword | Lang | Target page | Position | Impressions |',
    '|---|---|---|---|---|',
    ...tracked.map(k => {
      const rows = queriesNow.filter(r => r.keys[0].toLowerCase() === k.keyword.toLowerCase())
      const imp = rows.reduce((s, r) => s + r.impressions, 0)
      const best = rows.sort((a, b) => a.position - b.position)[0]
      return `| ${k.keyword} | ${k.lang} | ${k.page || '-'} | ${best ? pos(best.position) : 'not ranking'} | ${n(imp)} |`
    }),
    '',
  ]

  const dir = path.join(ROOT, 'radar', 'reports')
  fs.mkdirSync(dir, { recursive: true })
  const file = path.join(dir, `${arg('--month', cur.endDate.slice(0, 7))}.md`)
  fs.writeFileSync(file, L.join('\n'))
  console.log(`report -> ${path.relative(ROOT, file)}`)
}

main().catch(e => {
  console.error(e.message)
  process.exit(1)
})
