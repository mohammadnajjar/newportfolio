import type { CSSProperties } from 'react'

type Props = {
  /** Path to the official logo SVG (Simple Icons file in /public/icons). */
  src: string
  /** Box size. Pass null to size it from CSS (class). */
  size?: number | string | null
  /** Accessible name when the logo is not next to its text label. */
  label?: string
  className?: string
  style?: CSSProperties
}

/**
 * A third-party logo in the icon family's style: the official shape, one colour (currentColor),
 * the same square box as the icons. Uses a CSS mask, so the colour follows the text and hover states.
 */
export function TechLogo({ src, size = 20, label, className, style }: Props) {
  const url = `url("${src}")`
  return (
    <span
      className={['ni-logo', className || ''].filter(Boolean).join(' ')}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      title={label}
      style={{
        display: 'inline-block',
        flexShrink: 0,
        ...(size === null ? {} : { width: size, height: size }),
        backgroundColor: 'currentColor',
        WebkitMask: `${url} center / contain no-repeat`,
        mask: `${url} center / contain no-repeat`,
        ...style,
      }}
    />
  )
}
