/**
 * Copy for /tools/arabic-rtl-text-fixer/ (EN + AR). Same shape as data/tools/zatca-qr.ts:
 * page copy here, `ui` passed to the client component as props.
 */
export interface RtlFixerUi {
  privacy: string
  inputTitle: string
  inputLabel: string
  inputHint: string
  samples: string
  sampleList: Array<{ label: string; text: string }>
  clear: string
  modeLabel: string
  modeText: string
  modeTextHint: string
  modeHtml: string
  modeHtmlHint: string
  before: string
  after: string
  previewEmpty: string
  outputLabel: string
  copy: string
  copied: string
  markersLabel: string
  markersHint: string
  runs: string
  noArabic: string
  noLatin: string
}

export interface RtlFixerCopy {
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
  ui: RtlFixerUi
  whyTitle1: string
  whyTitle2: string
  whyParas: string[]
  exampleText: string
  exampleBefore: string
  exampleAfter: string
  howTitle1: string
  howTitle2: string
  howSteps: Array<{ title: string; text: string }>
  readTitle: string
  reads: Array<{ href: string; label: string }>
  faqTitle1: string
  faqTitle2: string
  faq: Array<{ q: string; a: string }>
  ctaTitle: string
  ctaDesc: string
  ctaBtn: string
}

const SAMPLE_LIST = 'نستخدم Laravel، Vue، React في المشروع.'
const SAMPLE_VERSION = 'استخدم Laravel 12 مع PHP 8.4.'
const SAMPLE_CLI = 'بعد النشر شغّل php artisan migrate --force ثم راجع السجل.'
const SAMPLE_MIXED = `${SAMPLE_LIST}\n${SAMPLE_VERSION}\n${SAMPLE_CLI}`

const en: RtlFixerCopy = {
  metaTitle: 'Arabic RTL Text Fixer: Fix Mixed Arabic and English',
  metaDesc: 'Free Arabic RTL text fixer. Paste Arabic with English words, numbers or code and get text that keeps its order, as Unicode isolates or HTML <bdi>.',
  ticker: 'Arabic RTL fixer | Unicode isolates FSI and PDI | HTML bdi output | Live preview | Runs in your browser',
  eyebrow: 'Free tool',
  title1: 'Arabic RTL',
  title2: 'mixed-text fixer',
  desc: 'Paste Arabic text that contains English words, version numbers or code. Each Latin run gets wrapped in an invisible isolate so the sentence reads in the right order.',
  crumbHome: 'Home',
  crumbTools: 'Tools',
  crumbName: 'Arabic RTL mixed-text fixer',
  appName: 'Arabic RTL Mixed-Text Fixer',
  ui: {
    privacy: 'Everything runs in your browser. Nothing you paste is sent to a server.',
    inputTitle: 'Your text',
    inputLabel: 'Arabic text with English words, numbers or code',
    inputHint: 'One or more lines. Existing isolates are removed first, so running it twice is safe.',
    samples: 'Try a sample',
    sampleList: [
      { label: 'List', text: SAMPLE_LIST },
      { label: 'Versions', text: SAMPLE_VERSION },
      { label: 'Command', text: SAMPLE_CLI },
      { label: 'All three', text: SAMPLE_MIXED },
    ],
    clear: 'Clear',
    modeLabel: 'Output format',
    modeText: 'Plain text',
    modeTextHint: 'Invisible FSI and PDI characters. Works in any field that takes text.',
    modeHtml: 'HTML',
    modeHtmlHint: 'Each run wrapped in <bdi>, the rest escaped. For pages you mark up.',
    before: 'Before',
    after: 'After',
    previewEmpty: 'Paste text or pick a sample to see the preview.',
    outputLabel: 'Fixed output',
    copy: 'Copy output',
    copied: 'Copied',
    markersLabel: 'Where the isolates went',
    markersHint: 'The isolates are invisible. Here each wrapped run is highlighted.',
    runs: 'Latin runs isolated: {n}',
    noArabic: 'No Arabic letters found. The fixer only changes Arabic text, so the output is the same as the input.',
    noLatin: 'No English words, numbers or code found, so there is nothing to isolate.',
  },
  whyTitle1: 'Why mixed text',
  whyTitle2: 'breaks',
  whyParas: [
    'Browsers lay out mixed text with the Unicode Bidirectional Algorithm. Arabic letters are strongly right-to-left and Latin letters strongly left-to-right. Spaces, commas, periods and brackets are neutral: they take their direction from the letters around them.',
    'That is where it goes wrong. A comma or space between two English words is pulled into one left-to-right run, so a list of tools shows up in reverse order for someone reading from the right. Punctuation that sits at the edge of an English word can jump to the other end of the line.',
    'An isolate fixes it. FSI (U+2068) and PDI (U+2069) wrap a run so the algorithm treats it as one neutral block inside the Arabic sentence. The run stays left-to-right inside, and the sentence around it keeps its order. In HTML the same thing is the <bdi> element.',
  ],
  exampleText: 'The same sentence, rendered right-to-left. Read both from the right: before the fix the list order is reversed.',
  exampleBefore: 'Before',
  exampleAfter: 'After',
  howTitle1: 'How it',
  howTitle2: 'works',
  howSteps: [
    { title: 'Find the Latin runs', text: 'Letters and digits, with the punctuation that belongs inside technical terms, such as Laravel 12, S/4HANA or --force.' },
    { title: 'Leave punctuation outside', text: 'A period, colon or comma at the end of a run stays outside the isolate, so it follows the Arabic sentence.' },
    { title: 'Wrap each run', text: 'Plain text gets FSI before and PDI after each run. HTML output wraps each run in <bdi> and escapes the rest.' },
  ],
  readTitle: 'Related reading',
  reads: [
    { href: '/blog/arabic-rtl-patterns', label: 'Arabic RTL web app development: bilingual apps that don\'t suffer' },
    { href: '/tools', label: 'More free tools' },
    { href: '/services', label: 'Building a bilingual product? See services' },
  ],
  faqTitle1: 'Common',
  faqTitle2: 'questions',
  faq: [
    {
      q: 'Why does Arabic text with English words look scrambled?',
      a: 'Spaces, commas and periods have no direction of their own. Between two English words they join the English run, so a list such as Laravel، Vue، React is shown in reverse order to a reader going right to left, and punctuation at the edge of an English word can move to the wrong end of the line.',
    },
    {
      q: 'What are FSI and PDI?',
      a: 'FSI (U+2068, First Strong Isolate) and PDI (U+2069, Pop Directional Isolate) are invisible Unicode characters. Text between them is laid out as a separate unit whose direction comes from its first strong letter, and the sentence around it treats the unit as one neutral block. They are the plain-text form of the HTML <code>&lt;bdi&gt;</code> element.',
    },
    {
      q: 'Should I use the plain text or the HTML output?',
      a: 'Use plain text where you cannot write markup: translation files, CMS fields, push notifications, chat messages, spreadsheets. Use the HTML output when you control the markup, because <code>&lt;bdi&gt;</code> is visible in the source and easy to review. Keep both out of page titles, meta descriptions and structured data so search engines see the plain text.',
    },
    {
      q: 'Does the fixer change my text?',
      a: 'It only adds invisible characters around English words, numbers and code. Every visible character stays the same. Isolates already in the text are removed first, so running it twice does not wrap anything twice. They do count in string length, so keep the stored source clean and apply the fix where the text is displayed when you can.',
    },
    {
      q: 'Is my text sent anywhere?',
      a: 'No. The fix and both previews are done by JavaScript in your browser. The page makes no request with what you paste.',
    },
  ],
  ctaTitle: 'Building an Arabic and English product?',
  ctaDesc: 'I design bilingual web and mobile apps where RTL is part of the architecture, not a late fix.',
  ctaBtn: 'See services',
}

const ar: RtlFixerCopy = {
  metaTitle: 'مصلح النص العربي المختلط بالإنجليزي RTL: أداة مجانية',
  metaDesc: 'أداة مجانية لإصلاح النص العربي الذي يحوي كلمات إنجليزية أو أرقاماً أو كوداً، فيبقى ترتيبه صحيحاً، بعزل Unicode أو وسم bdi في HTML.',
  ticker: 'مصلح النص العربي RTL | عزل Unicode بـ FSI وPDI | مخرجات HTML بوسم bdi | معاينة مباشرة | يعمل في متصفحك',
  eyebrow: 'أداة مجانية',
  title1: 'مصلح النص العربي',
  title2: 'المختلط بالإنجليزي',
  desc: 'الصق نصاً عربياً فيه كلمات إنجليزية أو أرقام إصدارات أو أوامر برمجية. تُحاط كل كلمة لاتينية بعلامة عزل غير مرئية فتُقرأ الجملة بترتيبها الصحيح.',
  crumbHome: 'الرئيسية',
  crumbTools: 'الأدوات',
  crumbName: 'مصلح النص العربي المختلط بالإنجليزي',
  appName: 'مصلح النص العربي المختلط بالإنجليزي (RTL)',
  ui: {
    privacy: 'كل شيء يعمل داخل متصفحك. لا يُرسل أي شيء تلصقه إلى أي خادم.',
    inputTitle: 'نصك',
    inputLabel: 'نص عربي فيه كلمات إنجليزية أو أرقام أو كود',
    inputHint: 'سطر واحد أو أكثر. تُحذف علامات العزل الموجودة أولاً، فلا ضرر من تشغيل الأداة مرتين.',
    samples: 'جرّب مثالاً',
    sampleList: [
      { label: 'قائمة', text: SAMPLE_LIST },
      { label: 'إصدارات', text: SAMPLE_VERSION },
      { label: 'أمر', text: SAMPLE_CLI },
      { label: 'الثلاثة معاً', text: SAMPLE_MIXED },
    ],
    clear: 'مسح',
    modeLabel: 'صيغة المخرجات',
    modeText: 'نص عادي',
    modeTextHint: 'محرفا FSI وPDI غير المرئيين. يعملان في أي حقل يقبل نصاً.',
    modeHtml: 'HTML',
    modeHtmlHint: 'كل مقطع داخل وسم <bdi> وباقي النص مُهرَّب. للصفحات التي تكتب وسومها بنفسك.',
    before: 'قبل',
    after: 'بعد',
    previewEmpty: 'الصق نصاً أو اختر مثالاً لتظهر المعاينة.',
    outputLabel: 'النص بعد الإصلاح',
    copy: 'انسخ النتيجة',
    copied: 'تم النسخ',
    markersLabel: 'أين وُضعت علامات العزل',
    markersHint: 'علامات العزل غير مرئية، لذا يظهر هنا كل مقطع معزول مظللاً.',
    runs: 'عدد المقاطع اللاتينية المعزولة: {n}',
    noArabic: 'لا توجد حروف عربية. الأداة تعدّل النص العربي فقط، لذا النتيجة مطابقة لما أدخلته.',
    noLatin: 'لا توجد كلمات إنجليزية أو أرقام أو كود، فلا شيء يحتاج إلى عزل.',
  },
  whyTitle1: 'لماذا يتلخبط',
  whyTitle2: 'النص المختلط',
  whyParas: [
    'يرتّب المتصفح النص المختلط وفق خوارزمية Unicode ثنائية الاتجاه. الحروف العربية اتجاهها من اليمين إلى اليسار بقوة، والحروف اللاتينية من اليسار إلى اليمين بقوة. أما المسافات والفواصل والنقاط والأقواس فمحايدة، تأخذ اتجاهها من الحروف المجاورة لها.',
    'وهنا تبدأ المشكلة. الفاصلة أو المسافة بين كلمتين إنجليزيتين تنضم إلى مقطع واحد من اليسار إلى اليمين، فتظهر قائمة الأدوات بترتيب معكوس لمن يقرأ من اليمين. وعلامة الترقيم الملاصقة لطرف كلمة إنجليزية قد تقفز إلى الطرف الآخر من السطر.',
    'الحل هو العزل. المحرفان FSI (U+2068) وPDI (U+2069) يحيطان بالمقطع فتعامله الخوارزمية ككتلة واحدة محايدة داخل الجملة العربية. يبقى المقطع من اليسار إلى اليمين في داخله، وتحافظ الجملة حوله على ترتيبها. وفي HTML يؤدي وسم <bdi> الدور نفسه.',
  ],
  exampleText: 'الجملة نفسها معروضة من اليمين إلى اليسار. اقرأ السطرين من اليمين: قبل الإصلاح ترتيب القائمة معكوس.',
  exampleBefore: 'قبل',
  exampleAfter: 'بعد',
  howTitle1: 'كيف',
  howTitle2: 'تعمل',
  howSteps: [
    { title: 'تحديد المقاطع اللاتينية', text: 'حروف وأرقام مع علامات الترقيم التي تكون جزءاً من المصطلح التقني، مثل Laravel 12 وS/4HANA و--force.' },
    { title: 'إبقاء الترقيم خارج العزل', text: 'النقطة أو النقطتان أو الفاصلة في نهاية المقطع تبقى خارج العزل، فتتبع الجملة العربية.' },
    { title: 'عزل كل مقطع', text: 'في النص العادي يوضع FSI قبل كل مقطع وPDI بعده. وفي مخرجات HTML يوضع كل مقطع داخل <bdi> ويُهرَّب باقي النص.' },
  ],
  readTitle: 'اقرأ أيضاً',
  reads: [
    { href: '/blog/arabic-rtl-patterns', label: 'تطوير تطبيقات ويب عربية RTL ثنائية اللغة دون معاناة' },
    { href: '/tools', label: 'أدوات مجانية أخرى' },
    { href: '/services', label: 'تبني منتجاً بالعربية والإنجليزية؟ اطّلع على الخدمات' },
  ],
  faqTitle1: 'أسئلة',
  faqTitle2: 'شائعة',
  faq: [
    {
      q: 'لماذا يظهر النص العربي الذي فيه كلمات إنجليزية مبعثراً؟',
      a: 'المسافات والفواصل والنقاط ليس لها اتجاه خاص بها. حين تقع بين كلمتين إنجليزيتين تنضم إلى المقطع الإنجليزي، فتظهر قائمة مثل Laravel، Vue، React بترتيب معكوس لمن يقرأ من اليمين، وقد تنتقل علامة الترقيم الملاصقة لكلمة إنجليزية إلى الطرف الخطأ من السطر.',
    },
    {
      q: 'ما هما FSI وPDI؟',
      a: 'FSI (U+2068) وPDI (U+2069) محرفان غير مرئيين في Unicode. النص بينهما يُرتَّب كوحدة مستقلة يحدد اتجاهها أول حرف قوي فيها، وتعامل الجملة المحيطة هذه الوحدة ككتلة محايدة واحدة. وهما الصيغة النصية لوسم <code>&lt;bdi&gt;</code> في HTML.',
    },
    {
      q: 'هل أستخدم النص العادي أم مخرجات HTML؟',
      a: 'استخدم النص العادي حيث لا يمكنك كتابة وسوم: ملفات الترجمة، وحقول أنظمة إدارة المحتوى، والإشعارات، ورسائل المحادثة، وجداول البيانات. واستخدم مخرجات HTML حين تتحكم في الوسوم، لأن <code>&lt;bdi&gt;</code> ظاهر في الكود وسهل المراجعة. وأبقِ الاثنين خارج عناوين الصفحات ووصف الميتا والبيانات المنظمة ليرى محرك البحث النص كما هو.',
    },
    {
      q: 'هل تغيّر الأداة نصي؟',
      a: 'تضيف فقط محارف غير مرئية حول الكلمات الإنجليزية والأرقام والكود، وكل حرف ظاهر يبقى كما هو. وتُحذف علامات العزل الموجودة أولاً، فلا يُعزل شيء مرتين إذا شغّلتها مرة ثانية. لكنها تُحسب في طول النص، لذا الأفضل أن يبقى النص المخزَّن نظيفاً وأن يُطبَّق الإصلاح عند العرض حين يكون ذلك ممكناً.',
    },
    {
      q: 'هل يُرسل نصي إلى أي مكان؟',
      a: 'لا. الإصلاح والمعاينتان يتمّان عبر JavaScript داخل متصفحك، ولا ترسل الصفحة أي طلب يحمل ما تلصقه.',
    },
  ],
  ctaTitle: 'تبني منتجاً بالعربية والإنجليزية؟',
  ctaDesc: 'أصمم تطبيقات ويب وجوال ثنائية اللغة يكون فيها الاتجاه من اليمين إلى اليسار جزءاً من البنية من البداية، لا إصلاحاً متأخراً.',
  ctaBtn: 'اطّلع على الخدمات',
}

export const rtlFixerCopy: Record<'en' | 'ar', RtlFixerCopy> = { en, ar }
export const RTL_EXAMPLE = SAMPLE_LIST
