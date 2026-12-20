/** Free browser tools listed on /tools/. Add new tools here. */
export interface ToolEntry {
  slug: string
  /** Short mono tag shown on the card. */
  tag: string
  en: { name: string; desc: string }
  ar: { name: string; desc: string }
}

export const TOOLS: ToolEntry[] = [
  {
    slug: 'zatca-qr',
    tag: 'ZATCA · TLV',
    en: {
      name: 'ZATCA QR code generator & decoder',
      desc: 'Build the Phase 1 TLV QR for a Saudi e-invoice, or paste a QR string to read and check every tag. Runs in your browser.',
    },
    ar: {
      name: 'مولد ومدقق QR الفاتورة الإلكترونية (زاتكا)',
      desc: 'أنشئ رمز QR بصيغة TLV للمرحلة الأولى، أو الصق نص الرمز لقراءة كل حقل والتحقق منه. يعمل بالكامل داخل متصفحك.',
    },
  },
  {
    slug: 'e-invoicing-readiness-check',
    tag: 'KSA · UAE',
    en: {
      name: 'E-invoicing readiness check (KSA & UAE)',
      desc: 'Twelve yes or no questions per country about your ERP and invoices, with a readiness level and next steps. Nothing is stored.',
    },
    ar: {
      name: 'فحص الجاهزية للفوترة الإلكترونية (السعودية والإمارات)',
      desc: 'اثنا عشر سؤالاً لكل دولة بنعم أو لا عن نظامك وفواتيرك، مع مستوى الجاهزية والخطوات التالية. لا يُحفظ أي شيء.',
    },
  },
  {
    slug: 'arabic-rtl-text-fixer',
    tag: 'RTL · BIDI',
    en: {
      name: 'Arabic RTL mixed-text fixer',
      desc: 'Paste Arabic text with English words, numbers or code and get it back in the right order, as Unicode isolates or HTML bdi.',
    },
    ar: {
      name: 'مصلح النص العربي المختلط بالإنجليزي (RTL)',
      desc: 'الصق نصاً عربياً فيه كلمات إنجليزية أو أرقام أو كود، واحصل عليه بترتيبه الصحيح، بعزل Unicode أو وسم bdi في HTML.',
    },
  },
]

export const toolsIndexCopy = {
  en: {
    metaTitle: 'Free Developer Tools for E-Invoicing',
    metaDesc: 'Free browser tools from Mohammad Najjar for e-invoicing and integration work: ZATCA QR codes, a readiness check and an RTL text fixer. Data stays local.',
    title1: 'Free',
    title2: 'tools',
    desc: 'Small utilities I built for e-invoicing and integration work. They run in your browser, so the data you enter stays on your device.',
    open: 'Open tool',
    crumbHome: 'Home',
    crumbTools: 'Tools',
  },
  ar: {
    metaTitle: 'أدوات مجانية للمطورين والفوترة الإلكترونية',
    metaDesc: 'أدوات مجانية تعمل في المتصفح لأعمال الفوترة الإلكترونية والتكامل: رمز QR لزاتكا، فحص الجاهزية، ومصحح النص العربي. لا يغادر جهازك أي شيء تكتبه.',
    title1: 'أدوات',
    title2: 'مجانية',
    desc: 'أدوات صغيرة بنيتها أثناء العمل على الفوترة الإلكترونية والتكامل بين الأنظمة. تعمل داخل متصفحك، فتبقى بياناتك على جهازك.',
    open: 'افتح الأداة',
    crumbHome: 'الرئيسية',
    crumbTools: 'الأدوات',
  },
} as const
