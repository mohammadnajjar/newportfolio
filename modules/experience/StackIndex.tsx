'use client'

import { useState, type ComponentType } from 'react'
import { TechLogo, type IconBaseProps } from '@/modules/icons'
import styles from './StackIndex.module.css'

/** A technology's mark: an official logo file (shown in one colour) or a concept icon from the set. */
export type StackMark = { slug: string; color: string } | { url: string } | { Icon: ComponentType<IconBaseProps> }

export type StackItem = { name: string; cats: string[]; icon?: StackMark }

type Props = {
  /** Category ids in display order, with their labels. An item sits in the band of its first category. */
  groups: { id: string; label: string; Glyph?: ComponentType<IconBaseProps> }[]
  allLabel: string
  filterLabel: string
  items: StackItem[]
}

function Mark({ mark }: { mark?: StackMark }) {
  if (!mark) return <span className={styles.markEmpty} aria-hidden="true" />
  if ('Icon' in mark) return <mark.Icon size={18} />
  const src = 'url' in mark ? mark.url : `/icons/${mark.slug}-${mark.color}.svg`
  return <TechLogo src={src} size={18} />
}

/**
 * The stack as a typeset index: one band per category (name, count, then the technologies in columns),
 * monochrome marks from the site icon family. The filter never reflows the page: it highlights the
 * matching technologies and dims the rest, so the reader keeps their place.
 */
export default function StackIndex({ groups, allLabel, filterLabel, items }: Props) {
  const [active, setActive] = useState('all')
  const count = (id: string) => (id === 'all' ? items.length : items.filter(i => i.cats.includes(id)).length)
  const bands = groups
    .map(g => ({ ...g, items: items.filter(i => i.cats[0] === g.id) }))
    .filter(b => b.items.length > 0)
  const on = (i: StackItem) => active === 'all' || i.cats.includes(active)

  return (
    <div className={styles.root} data-filtering={active === 'all' ? undefined : 'true'}>
      <div className={styles.filters} role="group" aria-label={filterLabel}>
        {[{ id: 'all', label: allLabel }, ...groups].map(g => (
          <button
            key={g.id}
            type="button"
            className={styles.filter}
            aria-pressed={active === g.id}
            onClick={() => setActive(g.id)}
          >
            {g.label}
            <span className={styles.filterCount}>{count(g.id)}</span>
          </button>
        ))}
      </div>

      <div className={styles.bands}>
        {bands.map((band, bi) => {
          const lit = band.items.some(on)
          return (
            <div key={band.id} className={styles.band} data-dim={lit ? undefined : 'true'} style={{ '--band': bi } as React.CSSProperties}>
              <div className={styles.head}>
                {band.Glyph && (
                  <span className={styles.glyph}>
                    <band.Glyph size={44} duotone />
                  </span>
                )}
                <h3 className={styles.name}>{band.label}</h3>
                <span className={styles.count}>{String(band.items.length).padStart(2, '0')}</span>
              </div>
              <ul className={styles.items}>
                {band.items.map(item => (
                  <li key={item.name} className={styles.item} data-dim={on(item) ? undefined : 'true'}>
                    <span className={styles.mark}>
                      <Mark mark={item.icon} />
                    </span>
                    <span className={styles.label} dir="auto">{item.name}</span>
                  </li>
                ))}
              </ul>
            </div>
          )
        })}
      </div>
    </div>
  )
}
