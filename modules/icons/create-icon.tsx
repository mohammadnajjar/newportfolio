import { createElement, type CSSProperties, type ReactNode } from 'react'
import type { Glyph, GlyphElement, IconBaseProps } from './types'

export const STROKE_WIDTH = 1.75

function drawn(els: GlyphElement[], prefix: string) {
  return els.map(([tag, attrs], i) => {
    const { f, ...rest } = attrs
    return createElement(tag, f ? { key: prefix + i, ...rest, fill: 'currentColor', stroke: 'none' } : { key: prefix + i, ...rest })
  })
}

/** Renders a compiled glyph as an inline SVG. No hooks: safe in server and client components. */
export function renderGlyph(glyph: Glyph, props: IconBaseProps = {}) {
  const { size = '1em', title, duotone, accentOpacity, mirror, className, style, ...rest } = props
  const flips = glyph.m && mirror !== false
  const cls = ['ni', flips ? 'ni-mirror' : '', className || ''].filter(Boolean).join(' ')
  const opacity = accentOpacity ?? (duotone ? 0.2 : 0)
  const children: ReactNode[] = []
  if (title) children.push(createElement('title', { key: 't' }, title))
  if (glyph.a) {
    children.push(
      createElement(
        'g',
        {
          key: 'a',
          className: 'ni-accent',
          fill: 'var(--ni-accent-color, currentColor)',
          stroke: 'none',
          style: { opacity: `var(--ni-accent-opacity, ${opacity})` } as CSSProperties,
        },
        drawn(glyph.a, 'a'),
      ),
    )
  }
  children.push(...drawn(glyph.l, 'l'))
  return createElement(
    'svg',
    {
      xmlns: 'http://www.w3.org/2000/svg',
      viewBox: '0 0 24 24',
      width: size,
      height: size,
      fill: 'none',
      stroke: 'currentColor',
      strokeWidth: STROKE_WIDTH,
      strokeLinecap: 'round',
      strokeLinejoin: 'round',
      focusable: 'false',
      className: cls,
      style,
      ...(title ? { role: 'img', 'aria-label': title } : { 'aria-hidden': true }),
      ...rest,
    },
    children,
  )
}

export function createIcon(displayName: string, glyph: Glyph) {
  const C = (props: IconBaseProps) => renderGlyph(glyph, props)
  C.displayName = displayName
  return C
}
