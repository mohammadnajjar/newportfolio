import Photo from './Photo'
import { sitePhoto, type PhotoId } from '@/data/site-photos'

/** Wide photo band placed right under a page header. */
export function PhotoBanner({ id, locale, slim = false, priority = false }: { id: PhotoId; locale: string; slim?: boolean; priority?: boolean }) {
  return (
    <div className={`ph-banner${slim ? ' ph-banner-slim' : ''}`}>
      <div className="container">
        <Photo photo={sitePhoto(id, locale)} priority={priority} className="ph-reveal" sizes="(max-width: 900px) 100vw, 1180px" />
      </div>
    </div>
  )
}

/** Three rounded photos in a row (first one a little wider). */
export function PhotoStrip({ ids, locale }: { ids: [PhotoId, PhotoId, PhotoId]; locale: string }) {
  return (
    <div className="ph-strip">
      {ids.map(id => (
        <Photo key={id} photo={sitePhoto(id, locale)} className="ph-reveal" sizes="(max-width: 900px) 100vw, 480px" />
      ))}
    </div>
  )
}

/** Two photos stacked with a slight tilt. */
export function PhotoStack({ ids, locale }: { ids: [PhotoId, PhotoId]; locale: string }) {
  return (
    <div className="ph-stack ph-reveal">
      {ids.map(id => (
        <Photo key={id} photo={sitePhoto(id, locale)} sizes="(max-width: 900px) 70vw, 420px" />
      ))}
    </div>
  )
}
