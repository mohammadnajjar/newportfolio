/**
 * Copy for the About page (/about/ and /ar/about/).
 *
 * Every fact here already appears elsewhere on the site: the experience
 * section of data/messages, config/app.config.ts, the Person JSON-LD in
 * lib/seo.tsx and the "About Mohammad Najjar" block of app/llms.txt.
 * Do not add facts that are not published there, and never name clients.
 *
 * Kept outside data/messages so parallel edits to the shared message files
 * do not conflict with this page.
 */

export interface AboutLink {
  label: string
  /** Internal path without locale prefix (e.g. '/experience') or an absolute URL. */
  href: string
  note?: string
}

export interface AboutQuestion {
  id: string
  q: string
  /** One short, quotable answer. Also used as the FAQPage answer text. */
  a: string
  bullets?: string[]
  chips?: string[]
  links?: AboutLink[]
}

export interface AboutCopy {
  metaTitle: string
  metaDesc: string
  ticker: string
  breadcrumbHome: string
  breadcrumbAbout: string
  eyebrow: string
  /** H1 split so the name can take the serif italic like other page headers. */
  title1: string
  title2: string
  summary: string
  sidebarTitle: string
  questions: AboutQuestion[]
  results: { years: string; projects: string; engineers: string; industries: string }
}

const SAME_AS: AboutLink[] = [
  { label: 'mohammadnajjar.com', href: 'https://mohammadnajjar.com/' },
  { label: 'web-development.ae', href: 'https://web-development.ae/' },
  { label: 'GitHub', href: 'https://github.com/mohammadnajjar' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/mglnaj' },
  { label: 'dev.to', href: 'https://dev.to/mohammad_najjar_5ad5cbc78' },
  { label: 'Telegram', href: 'https://t.me/MGLNaJ' },
  { label: 'Facebook', href: 'https://www.facebook.com/mglnaj' },
]

const en: AboutCopy = {
  metaTitle: 'Who is Mohammad Najjar? Solution Architect in Dubai',
  metaDesc:
    'Mohammad Najjar (محمد نجار) is a Solution Architect and Technical Lead in Dubai: 6+ years, 120+ projects, enterprise integration, SaaS, ERP and AI agents.',
  ticker: 'Who is Mohammad Najjar | محمد نجار | Solution Architect · Technical Lead | Dubai, UAE | 120+ projects · 14+ industries',
  breadcrumbHome: 'Home',
  breadcrumbAbout: 'About',
  eyebrow: 'About',
  title1: 'Who is',
  title2: 'Mohammad Najjar?',
  summary:
    'Mohammad Najjar (محمد نجار) is a Solution Architect and Technical Lead based in Dubai, United Arab Emirates, with six years of experience. He designs enterprise integrations, SaaS, ERP and AI agent systems for companies across the GCC, with 120+ production projects shipped and an 11-engineer team led.',
  sidebarTitle: 'On this page',
  questions: [
    {
      id: 'what-does-he-do',
      q: 'What does Mohammad Najjar do?',
      a: 'He is a Solution Architect. He takes work from client discovery and pre-sales to architecture, hands-on engineering and production, and his engineering background keeps the designs practical to build, maintain and scale.',
      bullets: [
        'Client discovery: workshops with business and IT stakeholders, requirements turned into an agreed scope.',
        'Solution design: AS-IS to TO-BE process maps, target architecture, integration baselines, ADRs and bilingual documentation.',
        'Pre-sales and bids: RFP, RFI and tender responses, technical and financial proposals, BoQ, SOWs and BRDs.',
        'Technical leadership and delivery governance: sprint governance, code reviews, phase gates, UAT sign-off, go-live and hypercare.',
      ],
    },
    {
      id: 'where-does-he-work',
      q: 'Where does Mohammad Najjar work now?',
      a: 'He is a Solution Architect at Easy Data Group in Dubai (2026 to present), where he designs enterprise solutions on UnifyApps, including direct-to-consumer commerce integrated with SAP S/4HANA, last-mile delivery, messaging and contact-centre systems.',
      bullets: [
        'Before that: Lead Full-Stack Engineer and Team Lead at YS Lootah Tech, Dubai (06/2024 to 2026), managing an 11-person engineering team across Laravel, React, Flutter and QA.',
        'Earlier: Team Leader and Web Developer at Newline Information Technology & Marketing, Dubai (05/2023 to 06/2024).',
        'Alongside: part-time freelance full-stack work since 10/2022.',
      ],
      links: [{ label: 'Full experience timeline', href: '/experience' }],
    },
    {
      id: 'technical-expertise',
      q: 'What are his technical skills?',
      a: 'Solution architecture and enterprise integration (UnifyApps, SAP S/4HANA, Oracle, Microsoft Entra, CRM platforms, REST APIs), multi-tenant SaaS, ERP and CRM, ZATCA and UAE e-invoicing, AI agents, and hands-on engineering in Laravel, .NET, React and Flutter.',
      chips: [
        'Solution Architecture', 'Enterprise Integration', 'SAP S/4HANA', 'UnifyApps', 'Oracle', 'Microsoft Entra',
        'AI Agents', 'Multi-tenant SaaS', 'ERP', 'CRM', 'ZATCA E-Invoicing', 'UAE E-Invoicing',
        'Laravel', '.NET', 'React', 'Flutter',
      ],
    },
    {
      id: 'achievements',
      q: 'What has he achieved?',
      a: '120+ production projects for 14+ industries across the GCC, and an 11-engineer team led. The numbers below come from his published experience.',
      bullets: [
        'Led an 11-person engineering team, contributing to a 35%+ drop in post-release defects.',
        'Architected and released 10 Android applications across multiple business lines.',
        'Shipped and maintained 50+ live websites end-to-end as a freelancer.',
        'Led the engineering of two production CRM platforms.',
        'Champion of SCPC 2019, Private Universities category.',
        'Bachelor of Information Technology (Computer Science), Ittihad Private University; M.Sc. Web Science in progress at the Syrian Virtual University.',
        'Speaks Arabic (native) and English (fluent).',
      ],
    },
    {
      id: 'official-profiles',
      q: 'What are his official websites and profiles?',
      a: 'His main website is mohammadnajjar.com. His Arabic-first services site is web-development.ae. His official profiles are listed below.',
      links: SAME_AS,
    },
    {
      id: 'not-to-be-confused',
      q: 'Is this the same Mohammad Najjar as the law firm?',
      a: 'No. This page is about Mohammad Najjar the Solution Architect and Technical Lead in Dubai. He is not connected to the law firm "محمد النجار للمحاماة", or to other people with the same name, such as doctors, lawyers, academics or film directors.',
    },
    {
      id: 'contact',
      q: 'How can I contact Mohammad Najjar?',
      a: 'By email at mohammadnajjamgl@gmail.com, on WhatsApp at +971 50 102 6045, on LinkedIn, or by booking a call. He is based in Dubai (GMT+4).',
      links: [
        { label: 'Email', href: 'mailto:mohammadnajjamgl@gmail.com' },
        { label: 'WhatsApp', href: 'https://wa.me/971501026045' },
        { label: 'LinkedIn', href: 'https://www.linkedin.com/in/mglnaj' },
        { label: 'Book a call', href: 'https://cal.com/mohammadnajjar' },
        { label: 'Contact page', href: '/contact' },
      ],
    },
    {
      id: 'explore',
      q: 'Where can I read more of his work?',
      a: 'His experience, projects, articles, free tools and technical glossary are all on this site.',
      links: [
        { label: 'Experience', href: '/experience', note: 'roles, architecture practice, education' },
        { label: 'Work', href: '/work', note: 'projects and case studies' },
        { label: 'Blog', href: '/blog', note: 'articles and tutorials' },
        { label: 'Tools', href: '/tools', note: 'free tools such as the ZATCA QR generator' },
        { label: 'Glossary', href: '/glossary', note: 'technical terms in English and Arabic' },
        { label: 'Services', href: '/services', note: 'what can be hired' },
      ],
    },
  ],
  results: {
    years: 'Years Building',
    projects: 'Production Projects',
    engineers: 'Engineers Led',
    industries: 'Industries',
  },
}

const ar: AboutCopy = {
  metaTitle: 'من هو محمد نجار؟ مهندس حلول وقائد تقني في دبي',
  metaDesc:
    'محمد نجار (Mohammad Najjar) مهندس حلول وقائد تقني في دبي، بخبرة 6 سنوات وأكثر من 120 مشروعاً في تكامل الأنظمة المؤسسية وSaaS وERP ووكلاء الذكاء الاصطناعي.',
  ticker: 'من هو محمد نجار | Mohammad Najjar | مهندس حلول · قائد تقني | دبي، الإمارات | +120 مشروعاً · +14 قطاعاً',
  breadcrumbHome: 'الرئيسية',
  breadcrumbAbout: 'عني',
  eyebrow: 'عني',
  title1: 'من هو',
  title2: 'محمد نجار؟',
  summary:
    'محمد نجار (Mohammad Najjar) مهندس حلول وقائد تقني مقيم في دبي، الإمارات العربية المتحدة، بخبرة ست سنوات. يصمم تكامل الأنظمة المؤسسية ومنصات SaaS وأنظمة ERP ووكلاء الذكاء الاصطناعي لشركات في الخليج، وسلّم أكثر من 120 مشروعاً إنتاجياً وقاد فريقاً من 11 مهندساً.',
  sidebarTitle: 'في هذه الصفحة',
  questions: [
    {
      id: 'what-does-he-do',
      q: 'ماذا يعمل محمد نجار؟',
      a: 'يعمل مهندس حلول. يرافق العمل من استكشاف احتياجات العميل والعروض الفنية إلى المعمارية والتنفيذ العملي والإطلاق، وخلفيته الهندسية تجعل التصاميم عملية في البناء والصيانة والتوسع.',
      bullets: [
        'استكشاف احتياجات العميل: ورش عمل مع فرق الأعمال وتقنية المعلومات، وتحويل المتطلبات إلى نطاق متفق عليه.',
        'تصميم الحلول: خرائط العمليات من الوضع الحالي إلى المستهدف، المعمارية المستهدفة، أسس التكامل، سجلات القرارات وتوثيق ثنائي اللغة.',
        'ما قبل البيع والمناقصات: الرد على RFP وRFI والمناقصات، العروض الفنية والمالية، جداول الكميات، SOW وBRD.',
        'القيادة التقنية وحوكمة التسليم: حوكمة السبرنت، مراجعة الكود، بوابات المراحل، اعتماد UAT، الإطلاق والدعم بعده.',
      ],
    },
    {
      id: 'where-does-he-work',
      q: 'أين يعمل محمد نجار حالياً؟',
      a: 'يعمل مهندس حلول في Easy Data Group في دبي (من 2026 حتى الآن)، حيث يصمم حلولاً مؤسسية على UnifyApps، منها تجارة مباشرة للمستهلك متكاملة مع SAP S/4HANA والتوصيل للميل الأخير وأنظمة المراسلة ومراكز الاتصال.',
      bullets: [
        'قبل ذلك: مهندس برمجيات متكامل قائد وقائد فريق في YS Lootah Tech في دبي (06/2024 إلى 2026)، حيث أدار فريقاً هندسياً من 11 شخصاً عبر Laravel وReact وFlutter وQA.',
        'وقبلها: قائد فريق ومطور ويب في Newline لتقنية المعلومات والتسويق في دبي (05/2023 إلى 06/2024).',
        'وبالتوازي: عمل حر بدوام جزئي كمطور برمجيات متكامل منذ 10/2022.',
      ],
      links: [{ label: 'الخبرات كاملة', href: '/experience' }],
    },
    {
      id: 'technical-expertise',
      q: 'ما خبرات محمد نجار التقنية؟',
      a: 'معمارية الحلول وتكامل الأنظمة المؤسسية (UnifyApps وSAP S/4HANA وOracle وMicrosoft Entra ومنصات CRM وواجهات REST)، منصات SaaS متعددة المستأجرين، أنظمة ERP وCRM، الفوترة الإلكترونية ZATCA والإماراتية، وكلاء الذكاء الاصطناعي، والتنفيذ العملي بـ Laravel و.NET وReact وFlutter.',
      chips: [
        'معمارية الحلول', 'تكامل الأنظمة', 'SAP S/4HANA', 'UnifyApps', 'Oracle', 'Microsoft Entra',
        'وكلاء الذكاء الاصطناعي', 'SaaS متعدد المستأجرين', 'ERP', 'CRM', 'فوترة ZATCA', 'الفوترة الإلكترونية في الإمارات',
        'Laravel', '.NET', 'React', 'Flutter',
      ],
    },
    {
      id: 'achievements',
      q: 'ما أبرز ما أنجزه محمد نجار؟',
      a: 'أكثر من 120 مشروعاً إنتاجياً لأكثر من 14 قطاعاً في الخليج، وقيادة فريق من 11 مهندساً. الأرقام التالية من خبراته المنشورة.',
      bullets: [
        'قاد فريقاً هندسياً من 11 شخصاً، مع انخفاض يتجاوز 35% في عيوب ما بعد الإطلاق.',
        'صمم وأطلق 10 تطبيقات Android عبر عدة خطوط أعمال.',
        'نفّذ وصان أكثر من 50 موقعاً حياً من البداية للنهاية في عمله الحر.',
        'قاد الهندسة الكاملة لمنصتي CRM إنتاجيتين.',
        'بطل SCPC 2019 في فئة الجامعات الخاصة.',
        'بكالوريوس تقنية المعلومات (علوم الحاسوب) من جامعة الاتحاد الخاصة، وماجستير علوم الويب قيد الدراسة في الجامعة الافتراضية السورية.',
        'يتحدث العربية (اللغة الأم) والإنجليزية (بطلاقة).',
      ],
    },
    {
      id: 'official-profiles',
      q: 'ما المواقع والحسابات الرسمية لمحمد نجار؟',
      a: 'موقعه الرئيسي mohammadnajjar.com، وموقع خدماته بالعربية web-development.ae. حساباته الرسمية في القائمة التالية.',
      links: SAME_AS,
    },
    {
      id: 'not-to-be-confused',
      q: 'هل هو نفسه مكتب "محمد النجار للمحاماة"؟',
      a: 'لا. هذه الصفحة عن محمد نجار مهندس الحلول والقائد التقني في دبي. لا صلة له بمكتب "محمد النجار للمحاماة"، ولا بأشخاص آخرين يحملون الاسم نفسه، مثل الأطباء والمحامين والأكاديميين والمخرجين.',
    },
    {
      id: 'contact',
      q: 'كيف أتواصل مع محمد نجار؟',
      a: 'عبر البريد mohammadnajjamgl@gmail.com، أو واتساب على الرقم +971 50 102 6045، أو LinkedIn، أو بحجز مكالمة. مقيم في دبي (GMT+4).',
      links: [
        { label: 'البريد الإلكتروني', href: 'mailto:mohammadnajjamgl@gmail.com' },
        { label: 'واتساب', href: 'https://wa.me/971501026045' },
        { label: 'LinkedIn', href: 'https://www.linkedin.com/in/mglnaj' },
        { label: 'احجز مكالمة', href: 'https://cal.com/mohammadnajjar' },
        { label: 'صفحة التواصل', href: '/contact' },
      ],
    },
    {
      id: 'explore',
      q: 'أين أقرأ المزيد عن أعماله؟',
      a: 'خبراته ومشاريعه ومقالاته وأدواته المجانية وقاموس المصطلحات التقنية كلها على هذا الموقع.',
      links: [
        { label: 'الخبرات', href: '/experience', note: 'الأدوار وممارسة المعمارية والتعليم' },
        { label: 'الأعمال', href: '/work', note: 'المشاريع ودراسات الحالة' },
        { label: 'المدونة', href: '/blog', note: 'مقالات ودروس تطبيقية' },
        { label: 'الأدوات', href: '/tools', note: 'أدوات مجانية مثل مولّد رمز QR لـ ZATCA' },
        { label: 'قاموس المصطلحات', href: '/glossary', note: 'مصطلحات تقنية بالعربية والإنجليزية' },
        { label: 'الخدمات', href: '/services', note: 'ما يمكن التعاقد عليه' },
      ],
    },
  ],
  results: {
    years: 'سنوات في البناء',
    projects: 'مشروعاً إنتاجياً',
    engineers: 'مهندساً قُدتهم',
    industries: 'قطاعاً',
  },
}

export function getAboutCopy(locale: string): AboutCopy {
  return locale === 'ar' ? ar : en
}
