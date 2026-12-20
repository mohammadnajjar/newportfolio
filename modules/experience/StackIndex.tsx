'use client'

import { useRef, useState, type ComponentType, type KeyboardEvent } from 'react'
import { TechLogo, type IconBaseProps } from '@/modules/icons'
import styles from './StackIndex.module.css'

/** A technology's mark: an official logo file (shown in one colour) or a concept icon from the set. */
export type StackMark = { slug: string; color: string } | { url: string } | { Icon: ComponentType<IconBaseProps> }

export type StackItem = { name: string; cats: string[]; icon?: StackMark }

type Props = {
  /** Layers in display order. A technology appears under every layer it belongs to. */
  groups: { id: string; label: string; Glyph?: ComponentType<IconBaseProps> }[]
  /** Accessible name of the tab list. */
  filterLabel: string
  items: StackItem[]
  /** Kept for API compatibility; the compact layout has no "all" tab. */
  allLabel?: string
}

function Mark({ mark }: { mark?: StackMark }) {
  if (!mark) return <span className={styles.markEmpty} aria-hidden="true" />
  if ('Icon' in mark) return <mark.Icon size={18} />
  const src = 'url' in mark ? mark.url : `/icons/${mark.slug}-${mark.color}.svg`
  return <TechLogo src={src} size={18} />
}

/**
 * The stack as one compact specimen: a single row of layer tabs and one panel of technologies.
 * All panels share one grid cell, so the box keeps the height of the fullest layer and never grows or
 * jumps when the reader switches. Every name stays in the HTML (inactive panels are only hidden).
 */
export default function StackIndex({ groups, filterLabel, items }: Props) {
  // Open on the fullest layer so the fixed-height box starts full.
  const fullest = groups.reduce((best, g) => {
    const n = items.filter(i => i.cats.includes(g.id)).length
    return n > best.n ? { id: g.id, n } : best
  }, { id: groups[0]?.id ?? '', n: -1 }).id
  const [active, setActive] = useState(fullest)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])

  function onKey(e: KeyboardEvent<HTMLDivElement>) {
    const i = groups.findIndex(g => g.id === active)
    const rtl = getComputedStyle(e.currentTarget).direction === 'rtl'
    let next = -1
    if (e.key === (rtl ? 'ArrowLeft' : 'ArrowRight')) next = (i + 1) % groups.length
    if (e.key === (rtl ? 'ArrowRight' : 'ArrowLeft')) next = (i - 1 + groups.length) % groups.length
    if (e.key === 'Home') next = 0
    if (e.key === 'End') next = groups.length - 1
    if (next < 0) return
    e.preventDefault()
    setActive(groups[next].id)
    tabs.current[next]?.focus()
  }

  return (
    <div className={styles.root}>
      <div className={styles.tabs} role="tablist" aria-label={filterLabel} onKeyDown={onKey}>
        {groups.map((g, i) => {
          const on = g.id === active
          return (
            <button
              key={g.id}
              ref={el => { tabs.current[i] = el }}
              type="button"
              role="tab"
              id={`stack-tab-${g.id}`}
              aria-selected={on}
              aria-controls={`stack-panel-${g.id}`}
              tabIndex={on ? 0 : -1}
              className={styles.tab}
              onClick={() => setActive(g.id)}
            >
              {g.Glyph && <g.Glyph size={18} />}
              <span>{g.label}</span>
            </button>
          )
        })}
      </div>

      <div className={styles.stage}>
        {groups.map(g => {
          const on = g.id === active
          return (
            <ul
              key={g.id}
              id={`stack-panel-${g.id}`}
              role="tabpanel"
              aria-labelledby={`stack-tab-${g.id}`}
              className={styles.panel}
              data-active={on ? 'true' : undefined}
              aria-hidden={on ? undefined : true}
            >
              {items.filter(item => item.cats.includes(g.id)).map((item, n) => (
                <li key={item.name} className={styles.item} style={{ '--n': n } as React.CSSProperties}>
                  <span className={styles.mark}>
                    <Mark mark={item.icon} />
                  </span>
                  <span className={styles.label} dir="auto">{item.name}</span>
                </li>
              ))}
            </ul>
          )
        })}
      </div>
    </div>
  )
}
