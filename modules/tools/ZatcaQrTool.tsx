'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import {
  decodeTlv,
  encodePhase1,
  utf8Bytes,
  validatePhase1,
  MAX_VALUE_BYTES,
  type DecodeResult,
  type Issue,
  type Phase1Fields,
} from '@/lib/zatca-tlv'
import type { ZatcaUi } from '@/data/tools/zatca-qr'

const SAMPLE: Phase1Fields = {
  sellerName: 'Bobs Records',
  vatNumber: '310122393500003',
  timestamp: '2022-04-25T15:30:00Z',
  total: '1000.00',
  vatAmount: '150.00',
}

const EMPTY: Phase1Fields = { sellerName: '', vatNumber: '', timestamp: '', total: '', vatAmount: '' }

const FIELD_TAG: Record<keyof Phase1Fields, number> = { sellerName: 1, vatNumber: 2, timestamp: 3, total: 4, vatAmount: 5 }

function fill(template: string, vars: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (_, k: string) => String(vars[k] ?? ''))
}

/** Keep ISO timestamps left-to-right inside Arabic sentences. */
function Bidi({ text }: { text: string }) {
  const parts = text.split(/(\d{4}-\d{2}-\d{2}T[\d:]+Z?)/)
  return (
    <>
      {parts.map((p, i) => (i % 2 ? <bdi key={i} dir="ltr">{p}</bdi> : p))}
    </>
  )
}

function issueText(ui: ZatcaUi, issue: Issue): string {
  const tag = issue.tag ?? ''
  const name = ui.tagNames[String(tag)] ?? ''
  return fill(ui.issues[issue.code] ?? issue.code, { tag, name })
}

async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    return false
  }
}

export default function ZatcaQrTool({ ui }: { ui: ZatcaUi }) {
  const [fields, setFields] = useState<Phase1Fields>(EMPTY)
  const [touched, setTouched] = useState<Partial<Record<keyof Phase1Fields, boolean>>>({})
  const [qrUrl, setQrUrl] = useState<string>('')
  const [copied, setCopied] = useState(false)
  const [decoderInput, setDecoderInput] = useState('')
  const [decoded, setDecoded] = useState<DecodeResult | null>(null)
  const decoderRef = useRef<HTMLTextAreaElement>(null)

  const complete = Object.values(fields).every(v => v.trim() !== '')
  const fieldIssues = useMemo(() => validatePhase1(fields), [fields])
  const tooLong = useMemo(
    () =>
      (Object.keys(fields) as Array<keyof Phase1Fields>)
        .map(k => ({ k, bytes: utf8Bytes(fields[k]).length }))
        .filter(x => x.bytes > MAX_VALUE_BYTES),
    [fields],
  )
  const blocking = fieldIssues.some(i => i.level === 'error') || tooLong.length > 0

  const base64 = useMemo(() => {
    if (!complete || tooLong.length) return ''
    try {
      return encodePhase1(fields)
    } catch {
      return ''
    }
  }, [fields, complete, tooLong.length])

  const ready = Boolean(base64) && !blocking

  useEffect(() => {
    let cancelled = false
    if (!ready) {
      setQrUrl('')
      return
    }
    import('qrcode')
      .then(QR => QR.toDataURL(base64, { errorCorrectionLevel: 'M', margin: 2, width: 512, color: { dark: '#0a0a0a', light: '#ffffff' } }))
      .then(url => {
        if (!cancelled) setQrUrl(url)
      })
      .catch(() => {
        if (!cancelled) setQrUrl('')
      })
    return () => {
      cancelled = true
    }
  }, [base64, ready])

  const set = (k: keyof Phase1Fields) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setFields(f => ({ ...f, [k]: e.target.value }))
    setCopied(false)
  }
  const blur = (k: keyof Phase1Fields) => () => setTouched(t => ({ ...t, [k]: true }))

  const errorFor = (k: keyof Phase1Fields): string | null => {
    if (!touched[k] || !fields[k]) return null
    const long = tooLong.find(x => x.k === k)
    if (long) return fill(ui.issues.too_long, { name: ui.tagNames[String(FIELD_TAG[k])], bytes: long.bytes })
    const issue = fieldIssues.find(i => i.tag === FIELD_TAG[k])
    return issue ? issueText(ui, issue) : null
  }

  const runDecode = (value: string) => setDecoded(decodeTlv(value))

  const sendToDecoder = () => {
    setDecoderInput(base64)
    runDecode(base64)
    decoderRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    decoderRef.current?.focus({ preventScroll: true })
  }

  const loadSample = () => {
    setFields(SAMPLE)
    setTouched({ sellerName: true, vatNumber: true, timestamp: true, total: true, vatAmount: true })
    setCopied(false)
  }

  const setNow = () => {
    setFields(f => ({ ...f, timestamp: new Date().toISOString().replace(/\.\d{3}Z$/, 'Z') }))
    setTouched(t => ({ ...t, timestamp: true }))
  }

  const input = (k: keyof Phase1Fields, label: string, hint: string, opts: { dir?: 'ltr' | 'auto'; inputMode?: 'numeric' | 'decimal'; placeholder?: string; action?: React.ReactNode } = {}) => {
    const id = `zq-${k}`
    const err = errorFor(k)
    return (
      <div className={`form-group${err ? ' zq-invalid' : ''}`}>
        <div className="zq-label-row">
          <label htmlFor={id}>{label}</label>
          {opts.action}
        </div>
        <input
          id={id}
          type="text"
          value={fields[k]}
          onChange={set(k)}
          onBlur={blur(k)}
          dir={opts.dir ?? 'ltr'}
          inputMode={opts.inputMode}
          placeholder={opts.placeholder}
          autoComplete="off"
          spellCheck={false}
          aria-invalid={Boolean(err)}
          aria-describedby={`${id}-hint`}
        />
        <p id={`${id}-hint`} className={err ? 'zq-error' : 'zq-hint'} role={err ? 'alert' : undefined}>
          <Bidi text={err ?? hint} />
        </p>
      </div>
    )
  }

  const errors = decoded?.issues.filter(i => i.level === 'error') ?? []
  const warnings = decoded?.issues.filter(i => i.level === 'warning') ?? []

  return (
    <div className="zq-tool">
      <p className="zq-privacy">{ui.privacy}</p>

      <div className="zq-gen">
        <form className="contact-form zq-card" onSubmit={e => e.preventDefault()} noValidate>
          <div className="zq-card-head">
            <h2>{ui.generatorTitle}</h2>
            <button type="button" className="zq-chip" onClick={loadSample}>{ui.sample}</button>
          </div>
          <p>{ui.generatorDesc}</p>
          {input('sellerName', ui.sellerName, ui.sellerHint, { dir: 'auto' })}
          {input('vatNumber', ui.vatNumber, ui.vatHint, { inputMode: 'numeric', placeholder: '3XXXXXXXXXXXXX3' })}
          {input('timestamp', ui.timestamp, ui.timestampHint, {
            placeholder: 'YYYY-MM-DDTHH:mm:ssZ',
            action: <button type="button" className="zq-chip zq-now" onClick={setNow}>{ui.now}</button>,
          })}
          <div className="form-row">
            {input('total', ui.total, ui.amountHint, { inputMode: 'decimal', placeholder: '1000.00' })}
            {input('vatAmount', ui.vatAmount, ui.amountHint, { inputMode: 'decimal', placeholder: '150.00' })}
          </div>
        </form>

        <div className="zq-card zq-result" aria-live="polite">
          <h2>{ui.resultTitle}</h2>
          <div className="zq-qr-frame">
            {qrUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={qrUrl} alt={ui.resultTitle} width={256} height={256} />
            ) : (
              <span className="zq-qr-empty">{ui.resultEmpty}</span>
            )}
          </div>
          {ready && (
            <>
              <div className="zq-out-label">
                <span>{ui.base64Label}</span>
                <span dir="ltr">{Math.floor((base64.replace(/=+$/, '').length * 3) / 4)} {ui.bytes}</span>
              </div>
              <code className="zq-out" dir="ltr">{base64}</code>
              <div className="zq-actions">
                <button
                  type="button"
                  className="btn-big zq-btn"
                  onClick={async () => setCopied(await copyText(base64))}
                >
                  {copied ? ui.copied : ui.copy}
                </button>
                {qrUrl && (
                  <a className="btn-big zq-btn zq-btn-light" href={qrUrl} download="zatca-qr.png">
                    {ui.downloadPng}
                  </a>
                )}
                <button type="button" className="btn-ghost" onClick={sendToDecoder}>{ui.sendToDecoder}</button>
              </div>
            </>
          )}
        </div>
      </div>

      <div className="contact-form zq-card zq-decoder">
        <h2>{ui.decoderTitle}</h2>
        <p>{ui.decoderDesc}</p>
        <div className="form-group">
          <label htmlFor="zq-decoder-input">{ui.decoderInput}</label>
          <textarea
            id="zq-decoder-input"
            ref={decoderRef}
            dir="ltr"
            rows={4}
            spellCheck={false}
            value={decoderInput}
            placeholder={ui.decoderPlaceholder}
            onChange={e => setDecoderInput(e.target.value)}
          />
        </div>
        <div className="zq-actions">
          <button type="button" className="btn-big zq-btn" onClick={() => runDecode(decoderInput)}>{ui.decode}</button>
          {(decoderInput || decoded) && (
            <button
              type="button"
              className="btn-ghost"
              onClick={() => {
                setDecoderInput('')
                setDecoded(null)
              }}
            >
              {ui.clear}
            </button>
          )}
        </div>

        {decoded && (
          <div className="zq-decoded" aria-live="polite">
            {errors.length === 0 && warnings.length === 0 && <p className="zq-ok">{ui.allGood}</p>}
            {(errors.length > 0 || warnings.length > 0) && (
              <ul className="zq-issues">
                {errors.map((i, n) => <li key={`e${n}`} className="zq-issue-error"><Bidi text={issueText(ui, i)} /></li>)}
                {warnings.map((i, n) => <li key={`w${n}`} className="zq-issue-warn"><Bidi text={issueText(ui, i)} /></li>)}
              </ul>
            )}
            {decoded.tags.length > 0 && (
              <div className="compare-wrap zq-table-wrap">
                <table className="compare-table zq-table">
                  <thead>
                    <tr>
                      <th>{ui.colTag}</th>
                      <th>{ui.colField}</th>
                      <th>{ui.colLength}</th>
                      <th>{ui.colValue}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {decoded.tags.map((t, n) => {
                      const phase2 = t.tag >= 6 && t.tag <= 9
                      const showText = !phase2 && t.text !== null
                      return (
                        <tr key={n}>
                          <td className="zq-mono" dir="ltr">{t.tag}</td>
                          <td>{ui.tagNames[String(t.tag)] ?? ui.tagNames.unknown}</td>
                          <td className="zq-mono" dir="ltr">{t.length}</td>
                          <td className="zq-value">
                            {showText ? (
                              <span dir="auto">{t.text}</span>
                            ) : (
                              <>
                                {phase2 && t.text !== null && /^[\x20-\x7e]+$/.test(t.text) ? (
                                  <code dir="ltr">{t.text}</code>
                                ) : (
                                  <>
                                    <span className="zq-sub">{ui.binaryNote}</span>
                                    <code dir="ltr">{t.base64}</code>
                                  </>
                                )}
                                <code dir="ltr" className="zq-hex">hex {t.hex}</code>
                              </>
                            )}
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
