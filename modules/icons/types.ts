import type { CSSProperties, SVGProps } from 'react'

/** One drawn element: [tag, attributes]. `f: 1` paints a small solid detail in the line colour. */
export type GlyphElement = [string, Record<string, string | number>]

/** Compiled icon: `l` line layer, `a` optional accent fill layer, `m` mirrors in RTL. */
export type Glyph = { l: GlyphElement[]; a?: GlyphElement[]; m?: 1 }

export type IconBaseProps = Omit<SVGProps<SVGSVGElement>, 'ref' | 'children' | 'width' | 'height' | 'mirror'> & {
  /** px number or any CSS length. Default `1em` so inline icons follow the text size. */
  size?: number | string
  /** Gives the icon a meaning for assistive tech (role="img" + <title>). Without it the icon is aria-hidden. */
  title?: string
  /** Show the accent fill layer (tiles). */
  duotone?: boolean
  /** Opacity of the accent layer when shown. Default 0.2 with `duotone`. */
  accentOpacity?: number
  /** Directional icons mirror on RTL pages by default. Pass false when a parent already flips. */
  mirror?: boolean
  className?: string
  style?: CSSProperties
}
