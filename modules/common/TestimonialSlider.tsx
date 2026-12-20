'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import type { KeyboardEvent, ReactNode } from 'react'
import { ChevronLeftIcon, ChevronRightIcon } from '@/modules/icons'

export interface TestimonialSlide {
  id: string
  /** Paragraphs, verbatim. Rendered with lang and dir from `lang`. */
  paragraphs: string[]
  lang: 'en'
  initials: string
  name: string
  meta: string
}

interface Props {
  slides: TestimonialSlide[]
  labels: {
    region: string
    prev: string
    next: string
    goTo: string // contains {n}
    readMore: string
    readLess: string
  }
  /** The existing styled quote, shown as the first slide. */
  first: ReactNode
  firstInitials: string
  firstName: string
  firstMeta: string
}

const AUTOPLAY_MS = 9000
const LONG_CHARS = 330

export default function TestimonialSlider({ slides, labels, first, firstInitials, firstName, firstMeta }: Props) {
  const total = slides.length + 1
  const [index, setIndex] = useState(0)
  const [expanded, setExpanded] = useState(false)
  const [paused, setPaused] = useState(false)
  const [stopped, setStopped] = useState(false)
  const [visible, setVisible] = useState(false)
  const [reduced, setReduced] = useState(true)
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReduced(mq.matches)
    const on = () => setReduced(mq.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])

  useEffect(() => {
    const el = rootRef.current
    if (!el || typeof IntersectionObserver === 'undefined') return
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.4 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const go = useCallback(
    (next: number, manual = true) => {
      setIndex(((next % total) + total) % total)
      setExpanded(false)
      if (manual) setStopped(true)
    },
    [total],
  )

  const autoplay = !reduced && !paused && !stopped && !expanded && visible
  useEffect(() => {
    if (!autoplay) return
    const id = window.setTimeout(() => go(index + 1, false), AUTOPLAY_MS)
    return () => window.clearTimeout(id)
  }, [autoplay, index, go])

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const rtl = getComputedStyle(e.currentTarget).direction === 'rtl'
    if (e.key === 'ArrowRight') go(index + (rtl ? -1 : 1))
    else if (e.key === 'ArrowLeft') go(index + (rtl ? 1 : -1))
    else if (e.key === 'Home') go(0)
    else if (e.key === 'End') go(total - 1)
    else return
    e.preventDefault()
  }

  return (
    <div
      ref={rootRef}
      className="tslider"
      role="region"
      aria-roledescription="carousel"
      aria-label={labels.region}
      onKeyDown={onKeyDown}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="tslider-stage" aria-live={autoplay ? 'off' : 'polite'}>
        <div
          className="tslide"
          role="group"
          aria-roledescription="slide"
          aria-label={`1 / ${total}`}
          data-active={index === 0}
          inert={index !== 0}
        >
          {first}
          <Author initials={firstInitials} name={firstName} meta={firstMeta} />
        </div>
        {slides.map((s, i) => {
          const active = index === i + 1
          const long = s.paragraphs.join(' ').length >= LONG_CHARS
          return (
            <div
              key={s.id}
              className="tslide"
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 2} / ${total}`}
              data-active={active}
              inert={!active}
            >
              <blockquote
                className="tquote"
                data-size={long ? 'long' : 'short'}
                data-open={long && active && expanded ? 'true' : 'false'}
                lang={s.lang}
                dir="ltr"
                id={`tq-${s.id}`}
              >
                {s.paragraphs.map((p, k) => (
                  <p key={k}>{p}</p>
                ))}
              </blockquote>
              {long && (
                <button
                  type="button"
                  className="tmore"
                  aria-expanded={expanded}
                  aria-controls={`tq-${s.id}`}
                  onClick={() => setExpanded((v) => !v)}
                >
                  {expanded ? labels.readLess : labels.readMore}
                </button>
              )}
              <Author initials={s.initials} name={s.name} meta={s.meta} />
            </div>
          )
        })}
      </div>

      <div className="tnav">
        <button type="button" className="tnav-btn" onClick={() => go(index - 1)} aria-label={labels.prev}>
          <ChevronLeftIcon size={20} />
        </button>
        <div className="tdots">
          {Array.from({ length: total }, (_, i) => (
            <button
              key={i}
              type="button"
              className="tdot"
              data-active={i === index}
              aria-label={labels.goTo.replace('{n}', String(i + 1))}
              aria-current={i === index ? 'true' : undefined}
              onClick={() => go(i)}
            />
          ))}
        </div>
        <button type="button" className="tnav-btn" onClick={() => go(index + 1)} aria-label={labels.next}>
          <ChevronRightIcon size={20} />
        </button>
      </div>
    </div>
  )
}

function Author({ initials, name, meta }: { initials: string; name: string; meta: string }) {
  return (
    <div className="quote-author">
      <div className="quote-avatar" aria-hidden="true">
        {initials}
      </div>
      <div>
        <div className="quote-name"><bdi>{name}</bdi></div>
        <div className="quote-role">{meta}</div>
      </div>
    </div>
  )
}
