'use client'

import { useMemo, useState } from 'react'
import { Link } from '@/lib/i18n/navigation'
import { isolateLatin as bidi } from '@/lib/bidi'
import {
  questionsFor,
  scoreReadiness,
  type Answer,
  type Country,
  type ReadinessQuestion,
  type ReadinessUi,
} from '@/data/tools/e-invoicing-readiness-check'
import { ArrowRightIcon } from '@/modules/icons'

const COUNTRIES: Country[] = ['ksa', 'uae', 'both']
const ANSWERS: Answer[] = ['yes', 'no', 'unsure']
const GROUPS: ReadinessQuestion['group'][] = ['data', 'process', 'ksa', 'uae']

const fill = (t: string, vars: Record<string, number>) => t.replace(/\{(\w+)\}/g, (_, k: string) => String(vars[k] ?? ''))

/** Answers live in component state only: nothing is stored, sent or put in the URL. */
export default function EinvoiceReadinessCheck({ ui }: { ui: ReadinessUi }) {
  const [country, setCountry] = useState<Country>('ksa')
  const [answers, setAnswers] = useState<Record<string, Answer | undefined>>({})

  const questions = useMemo(() => questionsFor(ui.questions, country), [ui.questions, country])
  const r = useMemo(() => scoreReadiness(questions, answers, ui.levels), [questions, answers, ui.levels])
  const complete = r.done === r.total
  const anyUnsure = r.gaps.some(q => answers[q.id] === 'unsure')

  return (
    <div className="zq-tool er-tool">
      <p className="zq-privacy">{ui.privacy}</p>

      <div className="zq-gen">
        <form className="contact-form zq-card er-form" onSubmit={e => e.preventDefault()} noValidate>
          <fieldset className="er-country">
            <legend>{ui.countryLabel}</legend>
            <div className="er-seg">
              {COUNTRIES.map(c => (
                <label key={c} className={`er-pill${country === c ? ' is-on' : ''}`}>
                  <input type="radio" name="er-country" value={c} checked={country === c} onChange={() => setCountry(c)} />
                  {ui.countries[c]}
                </label>
              ))}
            </div>
          </fieldset>

          {GROUPS.map(g => {
            const list = questions.filter(q => q.group === g)
            if (!list.length) return null
            return (
              <div key={g} className="er-group">
                <h2>{bidi(ui.groups[g])}</h2>
                {list.map(q => (
                  <fieldset key={q.id} className={`er-q${answers[q.id] ? ' is-answered' : ''}`}>
                    <legend>{bidi(q.q)}</legend>
                    <div className="er-seg">
                      {ANSWERS.map(a => (
                        <label key={a} className={`er-pill er-${a}${answers[q.id] === a ? ' is-on' : ''}`}>
                          <input
                            type="radio"
                            name={`er-${q.id}`}
                            value={a}
                            checked={answers[q.id] === a}
                            onChange={() => setAnswers(s => ({ ...s, [q.id]: a }))}
                          />
                          {ui.answers[a]}
                        </label>
                      ))}
                    </div>
                  </fieldset>
                ))}
              </div>
            )
          })}
        </form>

        <div className="zq-card zq-result er-result" aria-live="polite">
          <h2>{ui.resultTitle}</h2>
          <p className="er-progress">{fill(ui.progress, { done: r.done, total: r.total })}</p>

          {r.done === 0 ? (
            <p className="zq-qr-empty er-empty">{ui.resultEmpty}</p>
          ) : (
            <>
              <div className="er-score">
                <span className="er-pct" dir="ltr">{r.pct}%</span>
                <span className="er-yes">{fill(ui.score, { yes: r.yes, total: r.total })}</span>
              </div>
              {complete && (
                <div className="er-level">
                  <strong>{r.level.name}</strong>
                  <p>{bidi(r.level.text)}</p>
                </div>
              )}

              <h3 className="er-steps-title">{ui.stepsTitle}</h3>
              {r.gaps.length === 0 ? (
                complete && <p className="er-step-none">{ui.stepsNone}</p>
              ) : (
                <ol className="er-steps">
                  {r.gaps.map(q => (
                    <li key={q.id}>
                      <p>{bidi(q.step)}</p>
                      <Link href={q.link.href as never}>
                        {bidi(q.link.label)} <span className="arrow"><ArrowRightIcon mirror={false} /></span>
                      </Link>
                    </li>
                  ))}
                </ol>
              )}
              {anyUnsure && <p className="zq-hint">{ui.unsureNote}</p>}
            </>
          )}

          <p className="er-contact">
            {ui.contactText}{' '}
            <Link href="/contact">
              {ui.contactLink} <span className="arrow"><ArrowRightIcon mirror={false} /></span>
            </Link>
          </p>
          <p className="er-disclaimer">{ui.disclaimer}</p>
          {r.done > 0 && (
            <button type="button" className="btn-ghost" onClick={() => setAnswers({})}>{ui.reset}</button>
          )}
        </div>
      </div>
    </div>
  )
}
