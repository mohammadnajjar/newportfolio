#!/usr/bin/env node
/**
 * Najjar Radar quality gate for content/blog/*.json.
 *
 * Rules come from re-radar's ArticleQuality, adapted for this site.
 *   P0  blocks publishing (exit code 1 when any checked post has one)
 *   P1  lowers the score, must be explained in the PR
 *   P2  lowers the score a little
 *
 * Usage
 *   node radar/check.mjs                    check every post
 *   node radar/check.mjs content/blog/x.json   check only these files
 *   node radar/check.mjs --links            also request every external link (network)
 *   node radar/check.mjs --markdown         print a Markdown report (used as a PR comment)
 *   node radar/check.mjs --drafts           also apply P0 to drafts (default: drafts only get a report)
 *
 * Client names that must never appear are read from RADAR_BLOCKED_NAMES
 * (comma separated) or from .env.local. Never commit that list: this repo is public.
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const SELF = fileURLToPath(import.meta.url)
const ROOT = path.resolve(path.dirname(SELF), '..')
const CONTENT = path.join(ROOT, 'content', 'blog')

const args = process.argv.slice(2)
const flags = new Set(args.filter(a => a.startsWith('--')))
const files = args.filter(a => !a.startsWith('--'))

export const MIN_WORDS = 600
export const OPENING_MAX_WORDS = 60
export const META_MAX = 155
export const MARKERS = ['{ARTICLE_URL}', '[IMAGE', '[CHART', '[INTERNAL-LINK', '[LINK', 'TODO', 'TBD', 'lorem ipsum', 'as an ai']
export const AI_PHRASES = [
  'في عالم اليوم', 'في ظل التطورات المتسارعة', 'لا شك أن', 'لا شك في أن', 'مما لا شك فيه', 'تجدر الإشارة إلى أن',
  'من الجدير بالذكر', 'في الختام', 'ختاماً', 'وفي النهاية', 'يعد هذا بمثابة', 'بشكل عام', 'على حد سواء', 'نقلة نوعية',
  "in today's", 'fast-paced', 'delve', 'it is important to note', "it's important to note", 'game-changer', 'game changer',
  'in conclusion', 'nestled', 'testament to', 'look no further', 'unlock the', 'seamless', 'navigate the complex',
  'elevate', 'revolutionize', 'cutting-edge', 'robust solution',
]
const MIN_FAQ = 3
const WEIGHT = { P0: 30, P1: 10, P2: 3 }
const LOCALES = ['en', 'ar']
const REQUIRED = ['title', 'excerpt', 'metaDescription', 'category', 'thumbLabel', 'lead', 'body']

function blockedNames() {
  let raw = process.env.RADAR_BLOCKED_NAMES || ''
  const envFile = path.join(ROOT, '.env.local')
  if (!raw && fs.existsSync(envFile)) {
    const m = fs.readFileSync(envFile, 'utf8').match(/^RADAR_BLOCKED_NAMES=(.*)$/m)
    if (m) raw = m[1].replace(/^["']|["']$/g, '')
  }
  return raw.split(',').map(s => s.trim()).filter(Boolean)
}

export const stripHtml = html => String(html || '').replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/gi, ' ')
export const words = text => stripHtml(text).split(/\s+/).filter(Boolean).length
export const TUTORIAL_MIN_STEPS = 3
export const stepCount = html => [...String(html || '').matchAll(/<h2\b[^>]*>([\s\S]*?)<\/h2>/gi)]
  .filter(m => /^(?:step|الخطوة)\s*[0-9٠-٩]+/iu.test(stripHtml(m[1]).trim())).length
export const paragraphs = html => [...String(html || '').matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/gi)].map(m => stripHtml(m[1]).trim()).filter(Boolean)

/** @returns {{ score: number, issues: {level: string, code: string, message: string}[] }} */
export function checkPost(post, { blocked = [], deadLinks = [] } = {}) {
  const issues = []
  const add = (level, code, message) => issues.push({ level, code, message })

  if (!post.slug || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(post.slug) || post.slug.length > 60) {
    add('P0', 'slug', `Slug "${post.slug}" must be kebab-case ASCII, at most 60 characters.`)
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(post.date || '')) add('P0', 'date', 'Date must be YYYY-MM-DD.')
  if (!['draft', 'published'].includes(post.status)) add('P0', 'status', 'Status must be "draft" or "published".')
  if (!Array.isArray(post.sources)) add('P0', 'sources_shape', '"sources" must be a list.')

  const isOlderPersonalPost = (post.basedOn || []).includes('legacy')
  if (!isOlderPersonalPost && !(post.sources || []).length && !(post.basedOn || []).length) {
    add('P0', 'no_sources', 'No sources and no basedOn. Every fact needs a source a reader can open, or the post must say what real work it comes from.')
  }

  const filterTags = (post.filterTags || []).map(String)
  const isTutorial = filterTags.includes('tutorials')
  const isTechTutorial = isTutorial && filterTags.some(t => !['tutorials', 'leadership'].includes(t))
  const all = []
  for (const loc of LOCALES) {
    const l = post[loc]
    if (!l) { add('P0', `missing_${loc}`, `No "${loc}" version.`); continue }
    for (const key of REQUIRED) {
      if (!String(l[key] || '').trim()) add('P0', `empty_${loc}_${key}`, `${loc}.${key} is empty.`)
    }
    all.push(l.title, l.excerpt, l.metaDescription, l.lead, l.body, ...(l.faq || []).flatMap(f => [f.q, f.a]))

    const n = words(l.body)
    // Posts written before the radar are judged on what they are; new posts must be substantial.
    if (n < MIN_WORDS) add(isOlderPersonalPost ? 'P1' : 'P0', `thin_${loc}`, `${loc} body has ${n} words; at least ${MIN_WORDS} are needed to answer the search properly.`)
    const metaLen = String(l.metaDescription || '').length
    if (metaLen > META_MAX) add('P0', `meta_long_${loc}`, `${loc} meta description is ${metaLen} characters; the limit is ${META_MAX}.`)
    // The <title> is seoTitle when set, else title; past 60 characters search results cut it.
    const pageTitle = String(l.seoTitle || l.title || '')
    if (pageTitle.length > 60) add('P2', `title_long_${loc}`, `${loc} page title is ${pageTitle.length} characters; add a "seoTitle" of at most 60 with the keyword first (the h1 keeps "title").`)
    if (loc === 'ar' && l.bodyIsEnglish) add('P1', 'ar_body_english', 'The Arabic version still uses the English body.')

    const opening = paragraphs(l.lead || l.body)[0] || stripHtml(l.lead)
    const openWords = words(opening)
    if (openWords > OPENING_MAX_WORDS) add('P1', `answer_first_${loc}`, `${loc} opening has ${openWords} words. Give the answer in the first ${OPENING_MAX_WORDS}.`)

    const kw = String(post.targetKeyword?.[loc] || '').toLowerCase().trim()
    if (!kw) add('P1', `no_keyword_${loc}`, `No ${loc} target keyword.`)
    else {
      if (!String(l.title).toLowerCase().includes(kw)) add('P1', `keyword_title_${loc}`, `${loc} target keyword "${kw}" is not in the title.`)
      if (!stripHtml(`${l.lead} ${paragraphs(l.body)[0] || ''}`).toLowerCase().includes(kw)) {
        add('P2', `keyword_opening_${loc}`, `${loc} target keyword "${kw}" is not in the lead or first paragraph.`)
      }
    }
    if (!/<h2\b/i.test(l.body || '')) add('P1', `no_headings_${loc}`, `${loc} body has no <h2> sections.`)
    if (!/href="\/(?!\/)/.test(l.body || '')) add('P1', `no_internal_links_${loc}`, `${loc} body has no internal link to another page of the site.`)
    if ((l.faq || []).length < MIN_FAQ) add('P0', `no_faq_${loc}`, `${loc} has ${(l.faq || []).length} FAQ item(s); every post needs at least ${MIN_FAQ} (FAQ answers are what AI assistants quote).`)
    if ((l.toc || []).some(t => !new RegExp(`id="${t.id}"`).test(l.body || ''))) {
      add('P1', `toc_${loc}`, `${loc} table of contents points to a heading id that does not exist in the body.`)
    }
    if (/[—–]/.test(`${l.title} ${l.excerpt} ${l.metaDescription}`)) add('P2', `dash_${loc}`, `${loc} title, excerpt or meta uses an em or en dash; use a comma, colon or hyphen.`)
    if (isTutorial) {
      if (loc === 'ar' && !String(l.title || '').trim().startsWith('شرح')) add('P1', 'tutorial_title_ar', 'ar title of a tutorial must start with "شرح".')
      const steps = stepCount(l.body)
      if (steps < TUTORIAL_MIN_STEPS) add('P1', `tutorial_steps_${loc}`, `${loc} tutorial has ${steps} step sections; at least ${TUTORIAL_MIN_STEPS} <h2> headings like "Step 1: ..." / "الخطوة ١: ..." are needed.`)
      if (isTechTutorial && !/<pre\b[^>]*>\s*<code\b/i.test(l.body || '')) add('P2', `tutorial_code_${loc}`, `${loc} tech tutorial has no code block (<pre><code class="language-...">).`)
    }
  }

  const text = all.join('\n').toLowerCase()
  const markers = MARKERS.filter(m => text.includes(m.toLowerCase()))
  // Every post has a cover image (public/blog/<slug>.webp, 1600x900); a path that points nowhere blocks.
  if (!post.image) add('P1', 'no_image', 'No cover image: add "image": "/blog/<slug>.webp" (1600x900 WebP in public/blog).')
  else if (!String(post.image).startsWith('/blog/') || !fs.existsSync(path.join(process.cwd(), 'public', post.image))) add('P0', 'image_missing', `Cover image ${post.image} is not a file in public/blog.`)
  // Mohammad: no em dash or en dash anywhere in a post (it reads as machine-written). Use a comma, colon or hyphen.
  const dashes = all.join(' ').match(/[–—]/g) || []
  if (dashes.length) add('P0', 'em_dash', `${dashes.length} em/en dash(es) in the text; use a comma, a colon or a hyphen instead.`)
  if (markers.length) add('P0', 'markers', `Leftover placeholder: ${markers.join(', ')}.`)
  const names = blocked.filter(n => text.includes(n.toLowerCase()))
  if (names.length) add('P0', 'client_name', `Blocked client name in the text (${names.length} found). Describe the work without naming the client.`)
  const slop = AI_PHRASES.filter(p => text.includes(p.toLowerCase()))
  if (slop.length) add('P1', 'ai_phrases', `Machine-sounding phrases to cut or rewrite: ${slop.join(', ')}.`)
  const geo = deadLinks.filter(d => d.endsWith('(geo-blocked)'))
  const dead = deadLinks.filter(d => !d.endsWith('(geo-blocked)'))
  if (dead.length) add('P0', 'dead_links', `Links that do not open: ${dead.join(', ')}.`)
  if (geo.length) add('P2', 'geo_blocked_links', `Official links that only answer from inside their country, check them by hand: ${geo.join(', ')}.`)

  const score = Math.max(0, 100 - issues.reduce((s, i) => s + WEIGHT[i.level], 0))
  return { score, issues }
}

export function externalLinks(post) {
  const urls = new Set((post.sources || []).map(s => s.url))
  for (const loc of LOCALES) {
    for (const m of String(post[loc]?.body || '').matchAll(/href="(https?:\/\/[^"]+)"/g)) urls.add(m[1])
  }
  return [...urls]
}

// Official sites that refuse connections from outside their country (CI runners, our server in Europe).
// A timeout, refused connection or bot block (401/403/429) from them is not a dead link; a real 404/5xx still is.
const GEO_BLOCKED = ['zatca.gov.sa', 'u.ae', 'ai.gov.ae', 'tdra.gov.ae', 'mof.gov.ae', 'tax.gov.ae', 'dga.gov.sa', 'my.gov.sa', 'sdaia.gov.sa', 'vision2030.gov.sa', 'tamm.abudhabi', 'dge.gov.ae', 'uaelegislation.gov.ae', 'etimad.sa']
const geoBlocked = url => { try { const h = new URL(url).hostname.toLowerCase(); return GEO_BLOCKED.some(d => h === d || h.endsWith(`.${d}`)) } catch { return false } }

// Domains reserved for examples (RFC 2606, RFC 6761): sample URLs in a tutorial, never real links to open.
export const isExampleUrl = url => { try { return /(^|\.)(example\.(com|org|net)|example|test|localhost|invalid)$/.test(new URL(url).hostname.toLowerCase()) } catch { return false } }

async function deadLinksOf(post) {
  const dead = []
  for (const url of externalLinks(post)) {
    if (isExampleUrl(url)) continue
    try {
      let res = await fetch(url, { method: 'HEAD', redirect: 'follow', signal: AbortSignal.timeout(15000) })
      // Some servers answer HEAD wrongly (Google support pages: HEAD 404, GET 200): confirm any 4xx with a GET.
      if (res.status >= 400 && res.status < 500) res = await fetch(url, { redirect: 'follow', signal: AbortSignal.timeout(15000), headers: { 'User-Agent': 'Mozilla/5.0 (radar link check)' } })
      if (res.status >= 400) dead.push(geoBlocked(url) && [401, 403, 429].includes(res.status) ? `${url} (geo-blocked)` : `${url} (${res.status})`)
    } catch (e) {
      dead.push(geoBlocked(url) ? `${url} (geo-blocked)` : `${url} (${e.name === 'TimeoutError' ? 'timeout' : 'no response'})`)
    }
  }
  return dead
}

async function main() {
  const targets = files.length
    ? files.map(f => path.resolve(f))
    : fs.existsSync(CONTENT) ? fs.readdirSync(CONTENT).filter(f => f.endsWith('.json')).map(f => path.join(CONTENT, f)) : []
  const blocked = blockedNames()
  let failed = 0
  const out = []

  for (const file of targets) {
    if (!fs.existsSync(file)) continue
    let post
    try {
      post = JSON.parse(fs.readFileSync(file, 'utf8'))
    } catch (e) {
      failed++
      out.push({ file, post: { slug: path.basename(file) }, result: { score: 0, issues: [{ level: 'P0', code: 'json', message: `Invalid JSON: ${e.message}` }] } })
      continue
    }
    const deadLinks = flags.has('--links') ? await deadLinksOf(post) : []
    const result = checkPost(post, { blocked, deadLinks })
    const enforced = post.status === 'published' || flags.has('--drafts')
    if (enforced && result.issues.some(i => i.level === 'P0')) failed++
    out.push({ file, post, result })
  }

  if (flags.has('--markdown')) {
    const lines = ['## Radar quality gate', '', '| Post | Status | Score | P0 | P1 | P2 |', '|---|---|---|---|---|---|']
    for (const { post, result } of out) {
      const c = l => result.issues.filter(i => i.level === l).length
      lines.push(`| \`${post.slug}\` | ${post.status ?? '?'} | ${result.score} | ${c('P0')} | ${c('P1')} | ${c('P2')} |`)
    }
    for (const { post, result } of out.filter(o => o.result.issues.length)) {
      lines.push('', `### \`${post.slug}\``)
      for (const i of result.issues) lines.push(`- **${i.level}** \`${i.code}\`: ${i.message}`)
    }
    lines.push('', failed ? `**${failed} post(s) blocked by P0 issues.**` : 'No blocking issues.')
    console.log(lines.join('\n'))
  } else {
    for (const { post, result } of out) {
      console.log(`${String(result.score).padStart(3)}  ${post.status ?? '?'}  ${post.slug}`)
      for (const i of result.issues) console.log(`       ${i.level} ${i.code}: ${i.message}`)
    }
    console.log(failed ? `\n${failed} post(s) blocked by P0 issues.` : `\n${out.length} post(s) checked, no blocking issues.`)
  }
  process.exit(failed ? 1 : 0)
}

if (process.argv[1] && path.resolve(process.argv[1]) === SELF) {
  main()
}
