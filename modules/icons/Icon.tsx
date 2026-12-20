import { renderGlyph } from './create-icon'
import { glyphs } from './glyphs'
import type { IconName } from './icon-names'
import type { IconBaseProps } from './types'

export type IconProps = IconBaseProps & { name: IconName }

/** `<Icon name="mail" size={20} />`. Decorative by default; pass `title` when the icon carries meaning. */
export function Icon({ name, ...props }: IconProps) {
  return renderGlyph(glyphs[name], props)
}
