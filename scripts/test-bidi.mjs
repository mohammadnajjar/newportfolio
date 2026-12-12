#!/usr/bin/env node
/**
 * Unit test for lib/bidi.ts and the copy of the two tools that use it (run: npm run test:bidi).
 * Expected strings spell the isolates out: FSI = U+2068, PDI = U+2069.
 */
import assert from 'node:assert/strict'
import { isolateLatin, isolateLatinHtml, isolateLatinToBdi, stripIsolates } from '../lib/bidi.ts'
import { rtlFixerCopy } from '../data/tools/arabic-rtl-text-fixer.ts'
import { readinessCopy, questionsFor, scoreReadiness } from '../data/tools/e-invoicing-readiness-check.ts'

let passed = 0
const test = (name, fn) => {
  try {
    fn()
    passed++
    console.log(`ok   ${name}`)
  } catch (err) {
    console.error(`FAIL ${name}\n     ${err.message}`)
    process.exitCode = 1
  }
}

const I = s => `\u2068${s}\u2069`

test('Task sample: versions isolated, final period outside', () => {
  assert.equal(isolateLatin('استخدم Laravel 12 مع PHP 8.4.'), `استخدم ${I('Laravel 12')} مع ${I('PHP 8.4')}.`)
})

test('List with Arabic commas: each item isolated, commas stay Arabic', () => {
  assert.equal(isolateLatin('نستخدم Laravel، Vue، React في المشروع.'), `نستخدم ${I('Laravel')}، ${I('Vue')}، ${I('React')} في المشروع.`)
})

test('Trailing colon and comma stay outside the isolate', () => {
  assert.equal(isolateLatin('الإعداد direction: rtl, ثم'), `الإعداد ${I('direction: rtl')}, ثم`)
  assert.equal(isolateLatin('افتح الملف config.php:'), `افتح الملف ${I('config.php')}:`)
})

test('Command with a --flag stays one run', () => {
  assert.equal(isolateLatin('شغّل php artisan migrate --force ثم انتظر'), `شغّل ${I('php artisan migrate --force')} ثم انتظر`)
})

test('URL stays one run', () => {
  assert.equal(isolateLatin('زر https://mohammadnajjar.com/tools/ للمزيد'), `زر ${I('https://mohammadnajjar.com/tools/')} للمزيد`)
})

test('Technical terms with slash and digits', () => {
  assert.equal(isolateLatin('ربط SAP S/4HANA مع النظام'), `ربط ${I('SAP S/4HANA')} مع النظام`)
})

test('Arabic-Indic digits are left alone', () => {
  assert.equal(isolateLatin('الرقم ٣٤٥ هنا'), 'الرقم ٣٤٥ هنا')
})

test('Text without Arabic passes through unchanged', () => {
  assert.equal(isolateLatin('Use Laravel 12 with PHP 8.4.'), 'Use Laravel 12 with PHP 8.4.')
  assert.equal(isolateLatinToBdi('a < b & c'), 'a &lt; b &amp; c')
})

test('Multi-line text keeps its line breaks', () => {
  assert.equal(isolateLatin('سطر Vue\nسطر React.'), `سطر ${I('Vue')}\nسطر ${I('React')}.`)
})

test('stripIsolates makes the fix idempotent', () => {
  const once = isolateLatin('استخدم Laravel 12 مع PHP 8.4.')
  assert.equal(isolateLatin(stripIsolates(once)), once)
  assert.equal(stripIsolates(once), 'استخدم Laravel 12 مع PHP 8.4.')
})

test('HTML output: runs wrapped in <bdi>, punctuation outside', () => {
  assert.equal(isolateLatinToBdi('استخدم Laravel 12 مع PHP 8.4.'), 'استخدم <bdi>Laravel 12</bdi> مع <bdi>PHP 8.4</bdi>.')
})

test('HTML output escapes < > & " without isolating entity names', () => {
  assert.equal(
    isolateLatinToBdi('الشرط a < b & "c" هنا'),
    'الشرط <bdi>a</bdi> &lt; <bdi>b</bdi> &amp; &quot;<bdi>c</bdi>&quot; هنا',
  )
})

test('HTML output ignores isolates already in the input', () => {
  assert.equal(isolateLatinToBdi(isolateLatin('نستخدم Vue.')), 'نستخدم <bdi>Vue</bdi>.')
})

test('isolateLatinHtml still skips tags and code', () => {
  assert.equal(isolateLatinHtml('<p>نستخدم <code>npm run build</code> مع Vue</p>'), `<p>نستخدم <code>npm run build</code> مع ${I('Vue')}</p>`)
})

const dash = /[–—]/
const strings = obj => JSON.stringify(obj)

test('Titles <= 60 and meta descriptions <= 160 in both locales', () => {
  for (const copy of [rtlFixerCopy, readinessCopy]) {
    for (const l of ['en', 'ar']) {
      assert.ok(copy[l].metaTitle.length <= 60, `${l} title ${copy[l].metaTitle.length}: ${copy[l].metaTitle}`)
      assert.ok(copy[l].metaDesc.length <= 160, `${l} meta ${copy[l].metaDesc.length}: ${copy[l].metaDesc}`)
      assert.ok(copy[l].faq.length >= 4 && copy[l].faq.length <= 5, `${l} faq count`)
    }
  }
})

test('No em or en dashes in tool copy', () => {
  for (const copy of [rtlFixerCopy, readinessCopy]) assert.ok(!dash.test(strings(copy)))
})

test('Readiness: 12 questions per country, 17 for both, same ids in EN and AR', () => {
  for (const l of ['en', 'ar']) {
    const qs = readinessCopy[l].ui.questions
    assert.equal(questionsFor(qs, 'ksa').length, 12)
    assert.equal(questionsFor(qs, 'uae').length, 12)
    assert.equal(questionsFor(qs, 'both').length, 17)
  }
  assert.deepEqual(readinessCopy.en.ui.questions.map(q => q.id + q.scope + q.link.href), readinessCopy.ar.ui.questions.map(q => q.id + q.scope + q.link.href))
})

test('Readiness: score, level and gaps', () => {
  const ui = readinessCopy.en.ui
  const qs = questionsFor(ui.questions, 'uae')
  const all = v => Object.fromEntries(qs.map(q => [q.id, v]))
  assert.equal(scoreReadiness(qs, all('yes'), ui.levels).level.name, 'Well advanced')
  assert.equal(scoreReadiness(qs, all('no'), ui.levels).level.name, 'Early stage')
  const half = Object.fromEntries(qs.map((q, i) => [q.id, i < 6 ? 'yes' : 'unsure']))
  const r = scoreReadiness(qs, half, ui.levels)
  assert.equal(r.pct, 50)
  assert.equal(r.level.name, 'In progress')
  assert.equal(r.gaps.length, 6)
})

console.log(`\n${passed} passed`)
