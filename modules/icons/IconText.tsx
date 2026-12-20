import { Fragment, type ReactNode } from 'react'
import { renderGlyph } from './create-icon'
import { arrowLeft, arrowRight, arrowUpRight, check, star, xGlyph } from './glyphs'
import type { Glyph } from './types'

const ARABIC = /[؀-ۿ]/

/**
 * Renders a translated string and turns the symbols that act as icons into icons:
 * arrows (→ ←), go / open (↗), included (✓), not included (✕), rating / featured (★).
 * Each symbol keeps its place in the string. In Arabic text the author typed the arrow the way it
 * should look on screen, so the logical icon is the opposite one and the RTL mirror turns it back:
 * the page looks the same and the icon stays a directional icon.
 */
export function IconText({ text, rtl, size = '1em' }: { text: string; rtl?: boolean; size?: number | string }) {
  const isRtl = rtl ?? ARABIC.test(text)
  const map: Record<string, Glyph> = {
    '→': isRtl ? arrowLeft : arrowRight,
    '←': isRtl ? arrowRight : arrowLeft,
    '↗': arrowUpRight,
    '✓': check,
    '✕': xGlyph,
    '★': star,
  }
  const out: ReactNode[] = []
  text.split(/([→←↗✓✕★])/).forEach((part, i) => {
    if (!part) return
    const glyph = map[part]
    if (glyph) {
      out.push(<Fragment key={i}>{renderGlyph(glyph, { size, className: 'ni-inline', ...(part === '★' ? { accentOpacity: 1 } : {}) })}</Fragment>)
    } else {
      out.push(<Fragment key={i}>{part.replace(/ {2,}/g, ' ')}</Fragment>)
    }
  })
  return <>{out}</>
}
