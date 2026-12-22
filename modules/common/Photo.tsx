import Image from 'next/image'

export interface PhotoData {
  /** File name inside /public/images/site/ (webp). */
  file: string
  w: number
  h: number
  alt: string
  /** CC BY photos need a visible credit line. Public domain and CC0 photos leave this empty. */
  credit?: string
}

interface PhotoProps {
  photo: PhotoData
  /** Hero photos are loaded eagerly with high priority; everything else is lazy. */
  priority?: boolean
  sizes?: string
  className?: string
  style?: React.CSSProperties
}

/**
 * One licensed photo in the site frame (outlined, rounded, hard offset shadow).
 * Uses explicit width and height so the browser reserves the space (no layout shift).
 * `unoptimized`: the files are already resized and compressed to webp, so no runtime optimiser is needed.
 */
export default function Photo({ photo, priority = false, sizes = '(max-width: 768px) 100vw, 1100px', className = '', style }: PhotoProps) {
  return (
    <figure className={`ph ${className}`.trim()} style={style}>
      <Image
        src={`/images/site/${photo.file}`}
        alt={photo.alt}
        width={photo.w}
        height={photo.h}
        sizes={sizes}
        priority={priority}
        loading={priority ? undefined : 'lazy'}
        unoptimized
        draggable={false}
      />
      {photo.credit ? <figcaption className="ph-cap">{photo.credit}</figcaption> : null}
    </figure>
  )
}
