import type { PhotoData } from '@/modules/common/Photo'

/**
 * Licensed photography used across the site. Every file is listed with source, author and
 * licence in public/images/site/CREDITS.md. CC0 and public-domain photos need no on-page credit;
 * CC BY photos carry the visible `credit` line required by the licence.
 */
type Row = { file: string; w: number; h: number; en: string; ar: string; credit?: { en: string; ar: string } }

const ROWS = {
  'home-dashboard': { file: 'home-dashboard.webp', w: 800, h: 640, en: 'Open laptop on a desk showing a generic analytics dashboard with line and donut charts', ar: 'حاسوب محمول مفتوح على مكتب تظهر على شاشته لوحة تحليلات عامة برسوم خطية ودائرية' },
  'home-hands': { file: 'home-hands.webp', w: 800, h: 640, en: 'Top view of two hands typing on a laptop keyboard on a wooden desk', ar: 'منظر علوي ليدين تكتبان على لوحة مفاتيح حاسوب محمول فوق مكتب خشبي' },
  'home-phone': { file: 'home-phone.webp', w: 800, h: 640, en: 'A person holding a smartphone next to an open laptop on a wooden table', ar: 'شخص يمسك هاتفاً ذكياً بجانب حاسوب محمول مفتوح على طاولة خشبية' },
  'dubai-aerial': {
    file: 'dubai-aerial.webp', w: 960, h: 720,
    en: 'Aerial view of the Dubai skyline with the Burj Khalifa above low-rise neighbourhoods', ar: 'منظر جوي لأفق دبي مع برج خليفة فوق أحياء منخفضة المباني',
    credit: { en: 'Photo: Tim Reckmann, CC BY 2.0', ar: 'الصورة: Tim Reckmann، رخصة CC BY 2.0' },
  },
  'services-desk': { file: 'services-desk.webp', w: 1600, h: 610, en: 'Laptop on a light wooden desk next to a stack of books and a yellow chair', ar: 'حاسوب محمول على مكتب خشبي فاتح بجانب كومة كتب وكرسي أصفر' },
  'servers-a': {
    file: 'servers-a.webp', w: 960, h: 720,
    en: 'Close view of server racks in a data centre with rows of blue and green indicator lights', ar: 'لقطة قريبة لخزائن خوادم في مركز بيانات بصفوف من مؤشرات زرقاء وخضراء',
    credit: { en: 'Photo: NOIRLab/NSF/AURA/T. Slovinský, CC BY 4.0', ar: 'الصورة: NOIRLab/NSF/AURA/T. Slovinský، رخصة CC BY 4.0' },
  },
  'servers-b': {
    file: 'servers-b.webp', w: 1600, h: 460,
    en: 'A row of rack servers with blue status lights along the front panel', ar: 'صف من الخوادم في خزانة بمؤشرات حالة زرقاء على اللوحة الأمامية',
    credit: { en: 'Photo: NOIRLab/NSF/AURA/T. Slovinský, CC BY 4.0', ar: 'الصورة: NOIRLab/NSF/AURA/T. Slovinský، رخصة CC BY 4.0' },
  },
  'sector-containers': {
    file: 'sector-containers.webp', w: 800, h: 600,
    en: 'Stacked blue and brown shipping containers at a port, a symbol of logistics', ar: 'حاويات شحن زرقاء وبنية مكدسة في ميناء، رمز للخدمات اللوجستية',
    credit: { en: 'Photo: Luke Price, CC BY 2.0', ar: 'الصورة: Luke Price، رخصة CC BY 2.0' },
  },
  'sector-shop': { file: 'sector-shop.webp', w: 800, h: 600, en: 'Orange folding chairs and a small table outside a street cafe, a symbol of retail and hospitality', ar: 'كراسي برتقالية قابلة للطي وطاولة صغيرة أمام مقهى في الشارع، رمز لقطاع التجزئة والضيافة' },
  'ksa-road': { file: 'ksa-road.webp', w: 800, h: 600, en: 'A busy tree-lined avenue in Riyadh with office towers in the distance', ar: 'شارع مزدحم تصطف عليه الأشجار في الرياض وأبراج مكاتب في البعيد' },
  'about-code': { file: 'about-code.webp', w: 960, h: 720, en: 'Source code on a dark editor screen photographed at an angle', ar: 'شيفرة برمجية على شاشة محرر داكنة مصورة بزاوية مائلة' },
  'about-notes': { file: 'about-notes.webp', w: 1600, h: 610, en: 'A professional taking notes at a desk beside an open laptop', ar: 'موظف يدوّن ملاحظات على مكتب بجانب حاسوب محمول مفتوح' },
  'process-room': { file: 'process-room.webp', w: 1600, h: 610, en: 'Bright meeting room with a leather sofa, yellow armchairs and a plant', ar: 'غرفة اجتماعات مضيئة فيها أريكة جلدية ومقاعد صفراء ونبتة' },
  'process-draw': { file: 'process-draw.webp', w: 800, h: 600, en: 'A hand drawing a straight line with a ruler in a spiral notebook', ar: 'يد ترسم خطاً مستقيماً بمسطرة في دفتر حلزوني' },
  'process-notes': { file: 'process-notes.webp', w: 800, h: 600, en: 'Open notebook with a pencil and a cup of coffee on a wooden table', ar: 'دفتر مفتوح وقلم رصاص وفنجان قهوة على طاولة خشبية' },
  'work-setsquare': { file: 'work-setsquare.webp', w: 1600, h: 610, en: 'Top view of hands on a laptop with a phone and a set square on a dark wooden desk', ar: 'منظر علوي ليدين على حاسوب محمول مع هاتف ومثلث هندسي فوق مكتب خشبي داكن' },
  'contact-riyadh': { file: 'contact-riyadh.webp', w: 960, h: 540, en: 'Night view of a lit waterfront in Riyadh with a cable car above the water', ar: 'منظر ليلي لواجهة مائية مضاءة في الرياض مع عربة تلفريك فوق الماء' },
  'blog-notebooks': { file: 'blog-notebooks.webp', w: 1600, h: 460, en: 'Coffee, notebooks and a pen on a rustic wooden table', ar: 'قهوة ودفاتر وقلم على طاولة خشبية ريفية' },
  'tools-laptop': { file: 'tools-laptop.webp', w: 1600, h: 460, en: 'Hands typing on a laptop', ar: 'يدان تكتبان على حاسوب محمول' },
  'glossary-mug': { file: 'glossary-mug.webp', w: 1600, h: 460, en: 'Laptop beside a white mug on a wooden desk', ar: 'حاسوب محمول بجانب كوب أبيض على مكتب خشبي' },
} satisfies Record<string, Row>

export type PhotoId = keyof typeof ROWS

export function sitePhoto(id: PhotoId, locale: 'en' | 'ar' | string): PhotoData {
  const r: Row = ROWS[id]
  const l = locale === 'ar' ? 'ar' : 'en'
  return { file: r.file, w: r.w, h: r.h, alt: r[l], credit: r.credit?.[l] }
}
