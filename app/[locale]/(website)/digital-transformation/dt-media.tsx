// Photos for the digital transformation page. Every file is under /public/images/digital-transformation
// and its licence is recorded in CREDITS.md next to it. Alt text describes only what the picture shows.
type Credit = {
  author: string
  authorUrl?: string
  source: string
  sourceUrl: string
  licence: string
  licenceUrl: string
}

type Pic = {
  file: string
  w: number
  h: number
  small?: { file: string; w: number }
  alt: { en: string; ar: string }
  credit: Credit
}

const DIR = '/images/digital-transformation/'

const COMMONS = 'Wikimedia Commons'
const CC_BY_2 = 'https://creativecommons.org/licenses/by/2.0/'
const CC_BY_3 = 'https://creativecommons.org/licenses/by/3.0/'

export const PICS = {
  dubaiNight: {
    file: 'dubai-skyline-night-1600.webp',
    w: 1600,
    h: 640,
    small: { file: 'dubai-skyline-night-800.webp', w: 800 },
    alt: {
      en: 'The Dubai skyline at night with the towers lit up and reflected in the water',
      ar: 'أفق دبي في الليل وأبراجها مضاءة وتنعكس على سطح الماء',
    },
    credit: {
      author: 'Robert Bock',
      authorUrl: 'https://unsplash.com/@robertbock',
      source: 'Unsplash',
      sourceUrl: 'https://unsplash.com/photos/cV4qkkorDFY',
      licence: 'Unsplash License',
      licenceUrl: 'https://unsplash.com/license',
    },
  },
  dubaiSunset: {
    file: 'dubai-skyline-sunset-1000.webp',
    w: 1000,
    h: 625,
    alt: {
      en: 'The Dubai skyline as a dark silhouette against an orange sunset sky',
      ar: 'أفق دبي كظل داكن أمام سماء غروب برتقالية',
    },
    credit: {
      author: 'Lehtm25',
      authorUrl: 'https://commons.wikimedia.org/wiki/User:Lehtm25',
      source: COMMONS,
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Dubai_skyline_in_the_evening.jpg',
      licence: 'Public domain',
      licenceUrl: 'https://commons.wikimedia.org/wiki/File:Dubai_skyline_in_the_evening.jpg',
    },
  },
  riyadhNight: {
    file: 'riyadh-night-lights-1000.webp',
    w: 1000,
    h: 625,
    alt: {
      en: 'An aerial night view of Riyadh with streets and buildings picked out in orange lights',
      ar: 'منظر جوي ليلي للرياض تظهر فيه الشوارع والمباني بإضاءة برتقالية',
    },
    credit: {
      author: 'Jack Soma',
      source: COMMONS,
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Night_view_of_City_Riyadh_from_Hauptstadt_Saudi_Arabiens_-_panoramio.jpg',
      licence: 'CC BY 3.0',
      licenceUrl: CC_BY_3,
    },
  },
  cables: {
    file: 'network-cables-rack-1000.webp',
    w: 1000,
    h: 667,
    alt: {
      en: 'Network cables in orange, green and blue running through a dark equipment rack',
      ar: 'كابلات شبكة برتقالية وخضراء وزرقاء تمر داخل خزانة معدات داكنة',
    },
    credit: {
      author: 'Taylor Vick',
      authorUrl: 'https://unsplash.com/@tvick',
      source: 'Unsplash',
      sourceUrl: 'https://unsplash.com/photos/cable-network-M5tzZtFCOfs',
      licence: 'Unsplash License',
      licenceUrl: 'https://unsplash.com/license',
    },
  },
  hands: {
    file: 'hands-laptop-data-1000.webp',
    w: 1000,
    h: 750,
    alt: {
      en: 'Two hands on a laptop keyboard with a line chart on the screen',
      ar: 'يدان على لوحة مفاتيح حاسوب محمول وعلى الشاشة رسم بياني خطي',
    },
    credit: {
      author: 'Alesia Kozik',
      authorUrl: 'https://www.pexels.com/@alesiakozik/',
      source: 'Pexels',
      sourceUrl: 'https://www.pexels.com/photo/person-using-a-laptop-6771432/',
      licence: 'Pexels License',
      licenceUrl: 'https://www.pexels.com/license/',
    },
  },
  racks: {
    file: 'data-centre-racks-1000.webp',
    w: 1000,
    h: 750,
    alt: {
      en: 'A row of server racks in a data centre room with a raised tile floor',
      ar: 'صف من خزائن الخوادم في غرفة مراكز بيانات بأرضية مرتفعة من البلاط',
    },
    credit: {
      author: 'Carl Lender',
      source: COMMONS,
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Datacenter_Server_Racks_(22370909788).jpg',
      licence: 'CC BY 2.0',
      licenceUrl: CC_BY_2,
    },
  },
} satisfies Record<string, Pic>

export type PicKey = keyof typeof PICS

const ext = { target: '_blank', rel: 'noopener noreferrer' } as const

export function DtFigure({
  pic,
  ar,
  className = '',
  sizes,
  priority = false,
}: {
  pic: PicKey
  ar: boolean
  className?: string
  sizes: string
  priority?: boolean
}) {
  const p: Pic = PICS[pic]
  const c = p.credit
  const srcSet = p.small ? `${DIR}${p.small.file} ${p.small.w}w, ${DIR}${p.file} ${p.w}w` : undefined
  return (
    <figure className={`dtm ${className}`.trim()}>
      <div className="dtm-frame">
        <img
          src={DIR + p.file}
          srcSet={srcSet}
          sizes={srcSet ? sizes : undefined}
          width={p.w}
          height={p.h}
          alt={ar ? p.alt.ar : p.alt.en}
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          fetchPriority={priority ? 'high' : undefined}
        />
      </div>
      <figcaption className="dtm-credit">
        {ar ? 'صورة: ' : 'Photo: '}
        <bdi dir="ltr">
          {c.authorUrl ? <a href={c.authorUrl} {...ext}>{c.author}</a> : c.author}
          {', '}
          <a href={c.sourceUrl} {...ext}>{c.source}</a>
          {', '}
          <a href={c.licenceUrl} {...ext}>{c.licence}</a>
        </bdi>
      </figcaption>
    </figure>
  )
}
