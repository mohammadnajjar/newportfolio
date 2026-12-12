/**
 * Copy for /tools/zatca-qr/ (EN + AR). Kept out of data/messages/*.json so the tool
 * stays self-contained. `ui` is passed to the client component as props.
 */
export interface ZatcaUi {
  generatorTitle: string
  generatorDesc: string
  sellerName: string
  sellerHint: string
  vatNumber: string
  vatHint: string
  timestamp: string
  timestampHint: string
  now: string
  total: string
  vatAmount: string
  amountHint: string
  sample: string
  resultTitle: string
  resultEmpty: string
  base64Label: string
  copy: string
  copied: string
  downloadPng: string
  sendToDecoder: string
  bytes: string
  decoderTitle: string
  decoderDesc: string
  decoderInput: string
  decoderPlaceholder: string
  decode: string
  clear: string
  colTag: string
  colField: string
  colLength: string
  colValue: string
  allGood: string
  privacy: string
  tagNames: Record<string, string>
  binaryNote: string
  issues: Record<string, string>
}

export interface ZatcaCopy {
  metaTitle: string
  metaDesc: string
  ticker: string
  eyebrow: string
  title1: string
  title2: string
  desc: string
  crumbHome: string
  crumbTools: string
  crumbName: string
  appName: string
  ui: ZatcaUi
  howTitle1: string
  howTitle2: string
  howSteps: Array<{ title: string; text: string }>
  tlvTitle1: string
  tlvTitle2: string
  tlvDesc: string
  tlvHead: [string, string, string, string]
  tlvRows: Array<[string, string, string, string]>
  phaseTitle1: string
  phaseTitle2: string
  phaseParas: string[]
  readTitle: string
  reads: Array<{ href: string; label: string }>
  faqTitle1: string
  faqTitle2: string
  faq: Array<{ q: string; a: string }>
  ctaTitle: string
  ctaDesc: string
  ctaBtn: string
}

const en: ZatcaCopy = {
  metaTitle: 'ZATCA QR Code Generator & Decoder: Free TLV Tool',
  metaDesc: 'Free ZATCA QR code generator and decoder. Build the Phase 1 TLV Base64 for a Saudi e-invoice or check an existing one. Runs fully in your browser.',
  ticker: 'ZATCA QR | TLV encoder | Base64 decoder | Phase 1 and Phase 2 tags | Runs in your browser',
  eyebrow: 'Free tool',
  title1: 'ZATCA QR',
  title2: 'generator & decoder',
  desc: 'Build the TLV QR code a Saudi simplified tax invoice needs, or paste a QR string to see every tag and catch length and VAT number errors.',
  crumbHome: 'Home',
  crumbTools: 'Tools',
  crumbName: 'ZATCA QR generator & decoder',
  appName: 'ZATCA QR Code Generator & Decoder',
  ui: {
    generatorTitle: 'Generate',
    generatorDesc: 'Five Phase 1 fields. Values are encoded exactly as typed.',
    sellerName: 'Seller name',
    sellerHint: 'Arabic or English, as registered.',
    vatNumber: 'VAT registration number',
    vatHint: '15 digits, starts and ends with 3.',
    timestamp: 'Invoice timestamp (ISO 8601)',
    timestampHint: 'Example: 2022-04-25T15:30:00Z',
    now: 'Now',
    total: 'Invoice total with VAT',
    vatAmount: 'VAT amount',
    amountHint: 'Digits with up to 2 decimals, no currency.',
    sample: 'Load sample',
    resultTitle: 'QR code',
    resultEmpty: 'Fill the five fields to see the QR code.',
    base64Label: 'Base64 TLV payload',
    copy: 'Copy',
    copied: 'Copied',
    downloadPng: 'Download PNG',
    sendToDecoder: 'Check in decoder',
    bytes: 'bytes',
    decoderTitle: 'Decode',
    decoderDesc: 'Paste the Base64 text from a ZATCA QR code. Phase 2 codes with tags 6 to 9 work too.',
    decoderInput: 'Base64 QR payload',
    decoderPlaceholder: 'AQxCb2JzIFJlY29yZHMC...',
    decode: 'Decode',
    clear: 'Clear',
    colTag: 'Tag',
    colField: 'Field',
    colLength: 'Length',
    colValue: 'Value',
    allGood: 'All five Phase 1 tags are present and valid.',
    privacy: 'Everything runs in your browser. Nothing you type is sent to a server.',
    tagNames: {
      '1': 'Seller name',
      '2': 'VAT registration number',
      '3': 'Invoice timestamp',
      '4': 'Invoice total (with VAT)',
      '5': 'VAT amount',
      '6': 'Invoice hash',
      '7': 'ECDSA signature',
      '8': 'ECDSA public key',
      '9': 'ZATCA stamp signature',
      unknown: 'Unknown tag',
    },
    binaryNote: 'Binary value, shown as Base64 and hex.',
    issues: {
      empty: 'Paste a Base64 string first.',
      bad_base64: 'This is not valid Base64. Check for missing characters or a cut-off string.',
      truncated_header: 'The data ends in the middle of a tag header.',
      length_overflow: 'Tag {tag} declares a length longer than the remaining data. The length byte is wrong, often because characters were counted instead of UTF-8 bytes.',
      duplicate_tag: 'Tag {tag} appears more than once.',
      unknown_tag: 'Tag {tag} is not a ZATCA QR tag (1 to 9).',
      missing_tag: 'Tag {tag} ({name}) is missing.',
      bad_utf8: 'Tag {tag} is not valid UTF-8 text.',
      bad_vat: 'The VAT registration number must be 15 digits that start and end with 3.',
      bad_timestamp: 'The timestamp is not ISO 8601, for example 2022-04-25T15:30:00Z.',
      bad_amount: 'Tag {tag} must be a plain number with up to 2 decimals, for example 1000.00.',
      vat_exceeds_total: 'The VAT amount is larger than the invoice total.',
      too_long: '{name} is {bytes} bytes in UTF-8. One TLV length byte allows at most 255.',
    },
  },
  howTitle1: 'How it',
  howTitle2: 'works',
  howSteps: [
    { title: 'Each field becomes TLV', text: 'One byte for the tag number, one byte for the value length in UTF-8 bytes, then the value itself.' },
    { title: 'The fields are joined', text: 'Tags 1 to 5 are written one after another into a single byte array, in tag order.' },
    { title: 'The bytes become Base64', text: 'The byte array is Base64 encoded. That text is what goes inside the QR code and into the invoice XML.' },
  ],
  tlvTitle1: 'The TLV',
  tlvTitle2: 'tags',
  tlvDesc: 'Tags 1 to 5 are the Phase 1 fields. Phase 2 adds 6 to 9 so a scanner can verify the invoice offline.',
  tlvHead: ['Tag', 'Field', 'Phase', 'Example value'],
  tlvRows: [
    ['1', 'Seller name', '1 and 2', 'Bobs Records'],
    ['2', 'VAT registration number', '1 and 2', '310122393500003'],
    ['3', 'Invoice timestamp', '1 and 2', '2022-04-25T15:30:00Z'],
    ['4', 'Invoice total with VAT', '1 and 2', '1000.00'],
    ['5', 'VAT amount', '1 and 2', '150.00'],
    ['6', 'Hash of the invoice XML', '2', 'SHA-256, Base64'],
    ['7', 'ECDSA signature', '2', 'Signature bytes'],
    ['8', 'ECDSA public key', '2', 'Key bytes'],
    ['9', 'ZATCA stamp signature over the key', '2 (simplified)', 'Signature bytes'],
  ],
  phaseTitle1: 'Phase 1 vs',
  phaseTitle2: 'Phase 2',
  phaseParas: [
    'Phase 1 (generation, from December 2021) asked for a QR code with the five fields above. A tool like this one can build it, because nothing in it is secret.',
    'Phase 2 (integration, rolled out in waves) keeps tags 1 to 5 and adds the invoice hash, the ECDSA signature, the public key and, for simplified invoices, the stamp signature from ZATCA. Those values come from your signing setup, so a Phase 2 QR has to be generated by your e-invoicing solution, not typed by hand. The decoder here still reads a Phase 2 QR and shows tags 6 to 9 as Base64 and hex, which helps when you debug a signing pipeline.',
    'Check the current rules for your taxpayer wave in the official ZATCA Detailed Technical Guideline before you go live.',
  ],
  readTitle: 'Related reading',
  reads: [
    { href: '/blog/zatca-invoice-hash-chain-qr-tlv', label: 'ZATCA invoice hash chain and QR TLV, explained' },
    { href: '/blog/e-invoicing-integration-guide-zatca-uae', label: 'E-invoicing integration guide for ZATCA and the UAE' },
    { href: '/blog/multi-tenant-e-invoicing-zatca-uae', label: 'Multi-tenant e-invoicing for ZATCA and the UAE' },
    { href: '/services', label: 'Need it built into your system? See services' },
  ],
  faqTitle1: 'Common',
  faqTitle2: 'questions',
  faq: [
    {
      q: 'What does a ZATCA QR code contain?',
      a: 'A Base64 string of TLV data. Phase 1 holds five tags: seller name, VAT registration number, invoice timestamp, invoice total with VAT, and VAT amount. Phase 2 adds the invoice hash, ECDSA signature, public key and, for simplified invoices, the ZATCA stamp signature.',
    },
    {
      q: 'Why does my QR code fail when the seller name is in Arabic?',
      a: 'The length byte must count UTF-8 bytes, not characters. Most Arabic letters take 2 bytes in UTF-8, so a name of 10 Arabic letters is about 20 bytes. Code that uses the string length writes the wrong length and every tag after it is read wrongly.',
    },
    {
      q: 'Is this generator enough for Phase 2?',
      a: 'No. A Phase 2 QR needs the invoice hash and a signature made with your private key and ZATCA certificate, so it must come from your e-invoicing solution. Use this page to build Phase 1 QR codes and to decode and check Phase 2 ones.',
    },
    {
      q: 'Is my invoice data sent anywhere?',
      a: 'No. Encoding, decoding and the QR image are all done by JavaScript in your browser. The page makes no request with the values you type.',
    },
    {
      q: 'What VAT number format does ZATCA accept?',
      a: 'A Saudi VAT registration number is 15 digits and starts and ends with 3, for example 310122393500003. The tool flags any other format.',
    },
  ],
  ctaTitle: 'Building e-invoicing into an ERP or POS?',
  ctaDesc: 'I design ZATCA and UAE e-invoicing integrations, from the hash chain to multi-tenant onboarding.',
  ctaBtn: 'See services',
}

const ar: ZatcaCopy = {
  metaTitle: 'مولد QR زاتكا مجاني: إنشاء وفحص رمز الفاتورة',
  metaDesc: 'أداة مجانية لإنشاء رمز QR للفاتورة الإلكترونية حسب متطلبات زاتكا بصيغة TLV وBase64، وفك الرمز وفحص حقوله. تعمل بالكامل داخل متصفحك.',
  ticker: 'رمز QR زاتكا | ترميز TLV | فك Base64 | حقول المرحلتين الأولى والثانية | يعمل في متصفحك',
  eyebrow: 'أداة مجانية',
  title1: 'QR زاتكا',
  title2: 'إنشاء وفحص',
  desc: 'أنشئ رمز QR بصيغة TLV الذي تتطلبه الفاتورة الضريبية المبسطة في السعودية، أو الصق نص الرمز لترى كل حقل وتكتشف أخطاء الطول والرقم الضريبي.',
  crumbHome: 'الرئيسية',
  crumbTools: 'الأدوات',
  crumbName: 'مولد ومدقق QR زاتكا',
  appName: 'مولد ومدقق QR الفاتورة الإلكترونية (زاتكا)',
  ui: {
    generatorTitle: 'إنشاء الرمز',
    generatorDesc: 'خمسة حقول للمرحلة الأولى. تُرمَّز القيم كما تكتبها تماماً.',
    sellerName: 'اسم البائع',
    sellerHint: 'بالعربية أو الإنجليزية، كما هو مسجل.',
    vatNumber: 'رقم التسجيل الضريبي',
    vatHint: '15 رقماً، يبدأ بـ 3 وينتهي بـ 3.',
    timestamp: 'تاريخ ووقت الفاتورة (ISO 8601)',
    timestampHint: 'مثال: 2022-04-25T15:30:00Z',
    now: 'الآن',
    total: 'إجمالي الفاتورة مع الضريبة',
    vatAmount: 'مبلغ الضريبة',
    amountHint: 'أرقام بخانتين عشريتين كحد أقصى، بدون رمز العملة.',
    sample: 'تعبئة مثال',
    resultTitle: 'رمز QR',
    resultEmpty: 'املأ الحقول الخمسة ليظهر رمز QR.',
    base64Label: 'نص Base64 بصيغة TLV',
    copy: 'نسخ',
    copied: 'تم النسخ',
    downloadPng: 'تنزيل PNG',
    sendToDecoder: 'افحصه في المدقق',
    bytes: 'بايت',
    decoderTitle: 'فك الرمز',
    decoderDesc: 'الصق نص Base64 من رمز QR زاتكا. يقرأ أيضاً رموز المرحلة الثانية التي تحوي الحقول من 6 إلى 9.',
    decoderInput: 'نص Base64 من رمز QR',
    decoderPlaceholder: 'AQxCb2JzIFJlY29yZHMC...',
    decode: 'فك الرمز',
    clear: 'مسح',
    colTag: 'الوسم',
    colField: 'الحقل',
    colLength: 'الطول',
    colValue: 'القيمة',
    allGood: 'الحقول الخمسة للمرحلة الأولى موجودة وصحيحة.',
    privacy: 'كل شيء يعمل داخل متصفحك. لا يُرسل أي شيء تكتبه إلى أي خادم.',
    tagNames: {
      '1': 'اسم البائع',
      '2': 'رقم التسجيل الضريبي',
      '3': 'تاريخ ووقت الفاتورة',
      '4': 'إجمالي الفاتورة (مع الضريبة)',
      '5': 'مبلغ الضريبة',
      '6': 'بصمة الفاتورة (Hash)',
      '7': 'التوقيع الرقمي ECDSA',
      '8': 'المفتاح العام ECDSA',
      '9': 'توقيع ختم زاتكا',
      unknown: 'وسم غير معروف',
    },
    binaryNote: 'قيمة ثنائية، معروضة بصيغة Base64 وhex.',
    issues: {
      empty: 'الصق نص Base64 أولاً.',
      bad_base64: 'هذا النص ليس Base64 صحيحاً. تأكد أنه منسوخ كاملاً.',
      truncated_header: 'تنتهي البيانات في منتصف رأس أحد الحقول.',
      length_overflow: 'الوسم {tag} يذكر طولاً أكبر من البيانات المتبقية. بايت الطول خاطئ، وغالباً السبب عدّ الحروف بدل عدّ بايتات UTF-8.',
      duplicate_tag: 'الوسم {tag} مكرر.',
      unknown_tag: 'الوسم {tag} ليس من وسوم QR زاتكا (من 1 إلى 9).',
      missing_tag: 'الوسم {tag} ({name}) غير موجود.',
      bad_utf8: 'قيمة الوسم {tag} ليست نصاً صحيحاً بترميز UTF-8.',
      bad_vat: 'رقم التسجيل الضريبي يجب أن يكون 15 رقماً يبدأ بـ 3 وينتهي بـ 3.',
      bad_timestamp: 'التاريخ ليس بصيغة ISO 8601، مثل 2022-04-25T15:30:00Z.',
      bad_amount: 'قيمة الوسم {tag} يجب أن تكون رقماً بخانتين عشريتين كحد أقصى، مثل 1000.00.',
      vat_exceeds_total: 'مبلغ الضريبة أكبر من إجمالي الفاتورة.',
      too_long: 'حقل {name} طوله {bytes} بايت بترميز UTF-8، والحد الأقصى لبايت الطول الواحد 255.',
    },
  },
  howTitle1: 'كيف',
  howTitle2: 'يعمل',
  howSteps: [
    { title: 'كل حقل يصبح TLV', text: 'بايت لرقم الوسم، وبايت لطول القيمة محسوباً ببايتات UTF-8، ثم القيمة نفسها.' },
    { title: 'تُدمج الحقول', text: 'تُكتب الوسوم من 1 إلى 5 متتالية في مصفوفة بايتات واحدة، بترتيب أرقامها.' },
    { title: 'تتحول البايتات إلى Base64', text: 'تُرمَّز المصفوفة بصيغة Base64، وهذا النص هو ما يوضع داخل رمز QR وفي ملف XML للفاتورة.' },
  ],
  tlvTitle1: 'وسوم',
  tlvTitle2: 'TLV',
  tlvDesc: 'الوسوم من 1 إلى 5 هي حقول المرحلة الأولى. تضيف المرحلة الثانية الوسوم من 6 إلى 9 ليتمكن الماسح من التحقق من الفاتورة دون اتصال.',
  tlvHead: ['الوسم', 'الحقل', 'المرحلة', 'مثال'],
  tlvRows: [
    ['1', 'اسم البائع', 'الأولى والثانية', 'Bobs Records'],
    ['2', 'رقم التسجيل الضريبي', 'الأولى والثانية', '310122393500003'],
    ['3', 'تاريخ ووقت الفاتورة', 'الأولى والثانية', '2022-04-25T15:30:00Z'],
    ['4', 'إجمالي الفاتورة مع الضريبة', 'الأولى والثانية', '1000.00'],
    ['5', 'مبلغ الضريبة', 'الأولى والثانية', '150.00'],
    ['6', 'بصمة ملف XML للفاتورة', 'الثانية', 'SHA-256 بصيغة Base64'],
    ['7', 'التوقيع الرقمي ECDSA', 'الثانية', 'بايتات التوقيع'],
    ['8', 'المفتاح العام ECDSA', 'الثانية', 'بايتات المفتاح'],
    ['9', 'توقيع ختم زاتكا على المفتاح', 'الثانية (المبسطة)', 'بايتات التوقيع'],
  ],
  phaseTitle1: 'المرحلة الأولى',
  phaseTitle2: 'والثانية',
  phaseParas: [
    'المرحلة الأولى (مرحلة الإصدار، منذ ديسمبر 2021) تطلب رمز QR يحمل الحقول الخمسة أعلاه. يمكن لأداة مثل هذه أن تنشئه، فلا شيء فيه سري.',
    'المرحلة الثانية (مرحلة الربط والتكامل، وتطبَّق على دفعات) تبقي الحقول من 1 إلى 5 وتضيف بصمة الفاتورة والتوقيع الرقمي ECDSA والمفتاح العام، ولفواتير التبسيط توقيع ختم زاتكا. هذه القيم تأتي من إعدادات التوقيع لديك، لذا يجب أن يُنشئ نظام الفوترة الإلكترونية رمز المرحلة الثانية، لا أن يُكتب يدوياً. مع ذلك يقرأ المدقق هنا رمز المرحلة الثانية ويعرض الحقول من 6 إلى 9 بصيغة Base64 وhex، وهذا مفيد عند تتبع أخطاء التوقيع.',
    'راجع القواعد السارية على دفعتك في الدليل الفني التفصيلي الرسمي من زاتكا قبل الإطلاق.',
  ],
  readTitle: 'اقرأ أيضاً',
  reads: [
    { href: '/blog/zatca-invoice-hash-chain-qr-tlv', label: 'سلسلة بصمات الفواتير ورمز QR بصيغة TLV في زاتكا' },
    { href: '/blog/e-invoicing-integration-guide-zatca-uae', label: 'دليل تكامل الفوترة الإلكترونية مع زاتكا والإمارات' },
    { href: '/blog/multi-tenant-e-invoicing-zatca-uae', label: 'الفوترة الإلكترونية متعددة المستأجرين لزاتكا والإمارات' },
    { href: '/services', label: 'تحتاج ربطها بنظامك؟ اطّلع على الخدمات' },
  ],
  faqTitle1: 'أسئلة',
  faqTitle2: 'شائعة',
  faq: [
    {
      q: 'ماذا يحتوي رمز QR في فاتورة زاتكا؟',
      a: 'نص Base64 لبيانات بصيغة TLV. في المرحلة الأولى خمسة حقول: اسم البائع، ورقم التسجيل الضريبي، وتاريخ ووقت الفاتورة، والإجمالي مع الضريبة، ومبلغ الضريبة. وتضيف المرحلة الثانية بصمة الفاتورة والتوقيع الرقمي والمفتاح العام، ولفواتير التبسيط توقيع ختم زاتكا.',
    },
    {
      q: 'لماذا يفشل الرمز عندما يكون اسم البائع بالعربية؟',
      a: 'لأن بايت الطول يجب أن يعدّ بايتات UTF-8 لا الحروف. معظم الحروف العربية تأخذ بايتين في UTF-8، فاسم من 10 حروف عربية يقارب 20 بايت. الكود الذي يستخدم طول النص يكتب طولاً خاطئاً، فتُقرأ كل الحقول بعده بشكل خاطئ.',
    },
    {
      q: 'هل تكفي هذه الأداة للمرحلة الثانية؟',
      a: 'لا. رمز المرحلة الثانية يحتاج بصمة الفاتورة وتوقيعاً بمفتاحك الخاص وشهادة زاتكا، لذا يجب أن يأتي من نظام الفوترة الإلكترونية. استخدم هذه الصفحة لإنشاء رموز المرحلة الأولى، ولفك رموز المرحلة الثانية وفحصها.',
    },
    {
      q: 'هل تُرسل بيانات فاتورتي إلى أي مكان؟',
      a: 'لا. الترميز وفك الرمز وصورة QR كلها تتم عبر JavaScript داخل متصفحك، ولا ترسل الصفحة أي طلب يحمل القيم التي تكتبها.',
    },
    {
      q: 'ما صيغة الرقم الضريبي التي تقبلها زاتكا؟',
      a: 'رقم التسجيل في ضريبة القيمة المضافة في السعودية 15 رقماً، يبدأ بـ 3 وينتهي بـ 3، مثل 310122393500003. تنبهك الأداة إلى أي صيغة أخرى.',
    },
  ],
  ctaTitle: 'تبني الفوترة الإلكترونية داخل نظام ERP أو نقاط بيع؟',
  ctaDesc: 'أصمم تكاملات الفوترة الإلكترونية لزاتكا والإمارات، من سلسلة البصمات إلى تهيئة العملاء في المنصات متعددة المستأجرين.',
  ctaBtn: 'اطّلع على الخدمات',
}

export const zatcaCopy: Record<'en' | 'ar', ZatcaCopy> = { en, ar }
