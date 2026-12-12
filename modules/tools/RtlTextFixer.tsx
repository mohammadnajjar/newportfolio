'use client'

import { useMemo, useState } from 'react'
import { isolateLatin, isolateLatinToBdi, stripIsolates } from '@/lib/bidi'
import type { RtlFixerUi } from '@/data/tools/arabic-rtl-text-fixer'

const HAS_ARABIC = /[\u0600-\u06FF]/
const ISOLATED = /(\u2068[^\u2069]*\u2069)/

async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    return false
  }
}

export default function RtlTextFixer({ ui }: { ui: RtlFixerUi }) {
  const [input, setInput] = useState(ui.sampleList[ui.sampleList.length - 1].text)
  const [mode, setMode] = useState<'text' | 'html'>('text')
  const [copied, setCopied] = useState(false)

  const clean = useMemo(() => stripIsolates(input), [input])
  const fixed = useMemo(() => isolateLatin(clean), [clean])
  const html = useMemo(() => isolateLatinToBdi(clean), [clean])
  const runs = (fixed.match(/\u2068/g) ?? []).length
  const hasText = clean.trim() !== ''
  const hasArabic = HAS_ARABIC.test(clean)
  const output = mode === 'html' ? html : fixed

  const update = (value: string) => {
    setInput(value)
    setCopied(false)
  }

  return (
    <div className="zq-tool rt-tool">
      <p className="zq-privacy">{ui.privacy}</p>

      <div className="zq-gen">
        <form className="contact-form zq-card" onSubmit={e => e.preventDefault()} noValidate>
          <div className="zq-card-head">
            <h2>{ui.inputTitle}</h2>
            {hasText && (
              <button type="button" className="zq-chip" onClick={() => update('')}>{ui.clear}</button>
            )}
          </div>

          <div className="rt-samples" role="group" aria-label={ui.samples}>
            <span className="rt-samples-label">{ui.samples}</span>
            {ui.sampleList.map(s => (
              <button key={s.label} type="button" className="zq-chip" onClick={() => update(s.text)}>
                {s.label}
              </button>
            ))}
          </div>

          <div className="form-group">
            <label htmlFor="rt-input">{ui.inputLabel}</label>
            <textarea
              id="rt-input"
              dir="rtl"
              rows={6}
              spellCheck={false}
              value={input}
              onChange={e => update(e.target.value)}
              aria-describedby="rt-input-hint"
            />
            <p id="rt-input-hint" className="zq-hint">{isolateLatin(ui.inputHint)}</p>
          </div>

          <fieldset className="rt-mode">
            <legend>{ui.modeLabel}</legend>
            {(['text', 'html'] as const).map(m => (
              <label key={m} className={`rt-mode-opt${mode === m ? ' is-on' : ''}`}>
                <input
                  type="radio"
                  name="rt-mode"
                  value={m}
                  checked={mode === m}
                  onChange={() => {
                    setMode(m)
                    setCopied(false)
                  }}
                />
                <span className="rt-mode-name">{isolateLatin(m === 'text' ? ui.modeText : ui.modeHtml)}</span>
                <span className="rt-mode-hint">{isolateLatin(m === 'text' ? ui.modeTextHint : ui.modeHtmlHint)}</span>
              </label>
            ))}
          </fieldset>
        </form>

        <div className="zq-card zq-result rt-result" aria-live="polite">
          {!hasText ? (
            <p className="zq-qr-empty rt-empty">{ui.previewEmpty}</p>
          ) : (
            <>
              <div className="rt-preview-pair">
                <div>
                  <div className="zq-out-label"><span>{ui.before}</span></div>
                  <div className="rt-preview rt-preview-before" dir="rtl" lang="ar">{clean}</div>
                </div>
                <div>
                  <div className="zq-out-label"><span>{ui.after}</span></div>
                  <div className="rt-preview rt-preview-after" dir="rtl" lang="ar">{fixed}</div>
                </div>
              </div>

              {!hasArabic ? (
                <p className="rt-note">{ui.noArabic}</p>
              ) : runs === 0 ? (
                <p className="rt-note">{ui.noLatin}</p>
              ) : (
                <p className="zq-ok rt-count">{ui.runs.replace('{n}', String(runs))}</p>
              )}

              <label className="zq-out-label rt-out-label" htmlFor="rt-output">
                <span>{ui.outputLabel}</span>
                <span dir="ltr">{mode === 'html' ? 'HTML' : 'FSI / PDI'}</span>
              </label>
              <textarea id="rt-output" className="rt-output" dir="rtl" rows={5} readOnly value={output} />
              <div className="zq-actions">
                <button
                  type="button"
                  className="btn-big zq-btn"
                  onClick={async () => setCopied(await copyText(output))}
                >
                  {copied ? ui.copied : ui.copy}
                </button>
              </div>

              {runs > 0 && (
                <div className="rt-markers">
                  <div className="zq-out-label"><span>{ui.markersLabel}</span></div>
                  <p className="zq-hint">{ui.markersHint}</p>
                  <div className="rt-preview" dir="rtl" lang="ar">
                    {fixed.split(ISOLATED).map((part, i) =>
                      i % 2 ? (
                        <mark key={i} className="rt-mark">
                          <bdi>{part.slice(1, -1)}</bdi>
                        </mark>
                      ) : (
                        part
                      ),
                    )}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  )
}
