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
]

export const toolsIndexCopy = {
  en: {
    metaTitle: 'Free Developer Tools for E-Invoicing',
    metaDesc: 'Free browser tools from Mohammad Najjar for e-invoicing and integration work. Nothing you type leaves your device.',
    title1: 'Free',
    title2: 'tools',
    desc: 'Small utilities I built for e-invoicing and integration work. They run in your browser, so the data you enter stays on your device.',
    open: 'Open tool',
    crumbHome: 'Home',
    crumbTools: 'Tools',
  },
  ar: {
    metaTitle: 'أدوات مجانية للمطورين والفوترة الإلكترونية',
    metaDesc: 'أدوات مجانية تعمل في المتصفح لأعمال الفوترة الإلكترونية والتكامل بين الأنظمة. لا يغادر جهازك أي شيء تكتبه.',
    title1: 'أدوات',
    title2: 'مجانية',
    desc: 'أدوات صغيرة بنيتها أثناء العمل على الفوترة الإلكترونية والتكامل بين الأنظمة. تعمل داخل متصفحك، فتبقى بياناتك على جهازك.',
    open: 'افتح الأداة',
    crumbHome: 'الرئيسية',
    crumbTools: 'الأدوات',
  },
} as const
