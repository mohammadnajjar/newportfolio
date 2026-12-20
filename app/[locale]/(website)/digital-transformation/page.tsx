import { setRequestLocale } from 'next-intl/server'
import { Link } from '@/lib/i18n/navigation'
import { SiteTicker, SiteNav, SiteFooter } from '@/modules/common'
import { FAQAccordion } from '@/modules/faq'
import { isolateLatin, isolateLatinHtml } from '@/lib/bidi'
import { appConfig } from '@/config/app.config'
import { JsonLd, PERSON_ID, absoluteUrl, breadcrumbJsonLd, buildMetadata, personRef, webPageJsonLd } from '@/lib/seo'
import { staticPageDates } from '@/lib/git-dates'
import { Icon } from '@/modules/icons'
import { DtFigure } from './dt-media'
import './dt-media.css'

interface PageProps {
  params: Promise<{ locale: string }>
}

const PATH = 'digital-transformation'

// Official sources, opened and checked on 2026-12-20.
const SRC = {
  mofTimeline:
    'https://mof.gov.ae/en/news/ministry-of-finance-announces-the-issuance-of-two-ministerial-decisions-on-the-scope-of-obligations-and-the-timelines-for-implementing-the-electronic-invoicing-system-2/',
  uaeStrategy:
    'https://u.ae/en/about-the-uae/strategies-initiatives-and-awards/strategies-plans-and-visions/government-services-and-digital-transformation/uae-national-digital-government-strategy',
  uaePdpl: 'https://u.ae/en/about-the-uae/digital-uae/data/data-protection-laws',
  zatcaPhases: 'https://zatca.gov.sa/en/E-Invoicing/Introduction/Pages/Roll-out-phases.aspx',
  zatcaWave25: 'https://zatca.gov.sa/en/MediaCenter/News/Pages/Wave25-E-invoicing.aspx',
  sdaia: 'https://sdaia.gov.sa/en/SDAIA/about/Pages/RegulationsAndPolicies.aspx',
}

const a = (href: string, text: string) => `<a href="${href}" target="_blank" rel="noopener noreferrer">${text}</a>`

interface Fact { when: string; html: string }
interface Step { title: string; sub: string; p: string; li: string[]; time: string }
interface Pitfall { title: string; p: string }
interface CaseLink { href: string; text: string }
interface Faq { q: string; a: string }

const CONTENT = {
  en: {
    title: 'Digital Transformation in the UAE and Saudi Arabia',
    description:
      'Digital transformation for UAE and Saudi companies: a 5-step roadmap from systems audit to AI agents, the e-invoicing deadlines, and where projects fail.',
    ticker: 'DIGITAL TRANSFORMATION | UAE | SAUDI ARABIA | INTEGRATION | DATA | AI WITH APPROVALS',
    crumbHome: 'Home',
    crumbServices: 'Services',
    crumbSelf: 'Digital transformation',
    eyebrow: 'Digital transformation consultant, Dubai',
    h1A: 'Digital transformation',
    h1B: 'in the UAE and Saudi Arabia',
    answer:
      'For a company in the Gulf, digital transformation means four things, in this order: your systems talk to each other instead of people retyping data between them, routine processes run automatically with clear approvals, the numbers in your reports can be trusted, and only then AI that works on top of that data. It is a sequence of integration, process and data work, not a software purchase.',
    cred: 'I work on digital and data transformation projects for government and semi-government entities and private companies in the Gulf: enterprise integration, ERP, CRM and e-invoicing connections, multi-tenant SaaS and AI agents with approval steps.',
    ctaPrimary: 'Book a free 30-minute call',
    ctaSecondary: 'See the roadmap',
    whyTitleA: 'Why now in the UAE',
    whyTitleB: 'and Saudi Arabia',
    whyDesc:
      'In both countries the regulator has set dates that force clean, structured data out of every invoicing system. These are the dates on the official pages.',
    uaeTitle: 'Digital transformation in the UAE',
    ksaTitle: 'Digital transformation in Saudi Arabia',
    uae: [
      {
        when: '1 Jan 2027',
        html: `Businesses with annual revenue of AED 50 million or more start the UAE e-invoicing system, after appointing an accredited service provider by 31 July 2026. The pilot started on 1 July 2026 (${a(SRC.mofTimeline, 'UAE Ministry of Finance')}).`,
      },
      {
        when: '1 Jul 2027',
        html: `Businesses below AED 50 million follow, with a provider appointed by 31 March 2027 (${a(SRC.mofTimeline, 'Ministry of Finance')}).`,
      },
      {
        when: '1 Oct 2027',
        html: `In-scope government entities implement e-invoicing, also with a provider appointed by 31 March 2027 (${a(SRC.mofTimeline, 'Ministry of Finance')}).`,
      },
      {
        when: '2025 targets',
        html: `The ${a(SRC.uaeStrategy, 'UAE Digital Government Strategy 2025')} set targets of 100% of government services digitised end to end and 85% of transactions completed digitally.`,
      },
    ] as Fact[],
    ksa: [
      {
        when: '4 Dec 2021',
        html: `ZATCA's first e-invoicing phase made generating and storing compliant electronic invoices mandatory for resident VAT taxpayers (${a(SRC.zatcaPhases, 'ZATCA roll-out phases')}).`,
      },
      {
        when: 'Since 1 Jan 2023',
        html: `The integration phase connects invoicing systems to ZATCA in waves, and ZATCA notifies each wave at least six months in advance (${a(SRC.zatcaPhases, 'ZATCA')}).`,
      },
      {
        when: '1 Feb 2027',
        html: `Wave 25 covers taxpayers whose VAT revenue exceeded SAR 187,500 in any year from 2022 to 2025. ZATCA says it will notify them to integrate with the Fatoora platform by no later than 1 February 2027 (${a(SRC.zatcaWave25, 'ZATCA, Wave 25')}).`,
      },
      {
        when: 'Data',
        html: `SDAIA publishes the Personal Data Protection Law, its Implementing Regulation and a separate regulation on transferring personal data outside the Kingdom, and frames national data governance as part of Vision 2030 (${a(SRC.sdaia, 'SDAIA')}).`,
      },
    ] as Fact[],
    whyNote:
      'E-invoicing is the most concrete reason to start: it makes every ERP, POS and billing system produce structured data on a deadline. Fix your integrations and master data once for it, and you have done half of the work on the rest of this page.',
    dataTitleA: 'Data transformation:',
    dataTitleB: 'where the real work starts',
    dataP:
      'Government and semi-government projects almost always start here, and most private ones do too. The data sits in spreadsheets, in an old system nobody wants to touch, and in three versions of the customer list. Before any new platform, the job is to move from scattered files and legacy systems to one data layer people trust.',
    dataItems: [
      { t: 'Data migration', p: 'Records move out of legacy systems and spreadsheets with a written mapping, a trial run and reconciled counts before anyone switches.' },
      { t: 'Data quality and ownership', p: 'Each master data set (customers, items, suppliers, employees) gets a named owner and rules for who can create or change a record.' },
      { t: 'One integration layer', p: 'Systems exchange data through APIs, queues and an integration platform where it fits, instead of point-to-point scripts nobody can trace.' },
      { t: 'Reporting and dashboards', p: 'Built on the cleaned data, so management reads one number, not three.' },
      { t: 'Arabic data', p: 'Names, addresses and documents stored and searched correctly in Arabic and English, and reports that print right to left.' },
    ],
    roadmapTitleA: 'The roadmap',
    roadmapTitleB: 'I work with',
    roadmapDesc: 'Five steps, each with a clear deliverable. The durations are typical ranges for a mid-sized company; the written scope fixes them for your case.',
    steps: [
      {
        title: 'Assess current systems and processes',
        sub: 'What you run today',
        p: 'I review the systems you run, how data moves between them, and where people retype, export or chase approvals by hand.',
        li: ['A map of systems and integrations', 'The manual steps that cost the most hours', 'Gaps in e-invoicing, data protection and Arabic support', 'A short report with priorities'],
        time: '2 to 3 weeks',
      },
      {
        title: 'Map processes and data owners',
        sub: 'Before any tool is chosen',
        p: 'For the processes that matter most we write down the steps, the decisions, the systems involved and who owns each data set.',
        li: ['Process maps for the priority processes', 'A named owner for each master data set', 'Target architecture and decision records', 'A phased plan with a fixed scope per phase'],
        time: '2 to 4 weeks',
      },
      {
        title: 'Integrate and automate',
        sub: 'ERP, CRM, payments, e-invoicing',
        p: 'Connect ERP, CRM, payment gateways and e-invoicing so data is entered once. Automate approvals and hand-offs with workflow automation or a low-code platform where that is enough, and custom code where it is not.',
        li: ['API and queue-based integrations with retries and logs', 'The e-invoicing connection: ZATCA in Saudi Arabia, an accredited provider in the UAE', 'Automated workflows with approval steps', 'A runbook for when a system is down'],
        time: '6 to 16 weeks per phase',
      },
      {
        title: 'Data and reporting',
        sub: 'One source per number',
        p: 'With the systems connected, build the reporting layer on top of the cleaned data, refreshed automatically.',
        li: ['A reporting data model', 'Dashboards for management and operations', 'Data quality checks and alerts', 'Reports in Arabic and English'],
        time: '4 to 8 weeks',
      },
      {
        title: 'AI assistants and agents with approvals',
        sub: 'On top of clean data',
        p: 'Now AI pays off: assistants that answer from your own documents and data, and agents that prepare an action (a draft invoice, a purchase request, a reply) that a person approves before anything changes.',
        li: ['One use case piloted with real users', 'An approval step before any action that moves money or data', 'An audit log of every agent action', 'A measured result before scaling'],
        time: '4 to 6 week pilot',
      },
    ] as Step[],
    failTitleA: 'Where transformation',
    failTitleB: 'projects fail',
    pitfalls: [
      { title: 'Buying software before fixing the process', p: 'A new system on top of the old process gives you the same problems at a higher price. I map the process first and choose the tool against it.' },
      { title: 'No data owner', p: 'When nobody owns the customer list, every system keeps its own copy. Each master data set gets a named owner before migration starts.' },
      { title: 'Big-bang replacement', p: 'Switching everything on one weekend is how projects stall for a year. I replace in phases, run old and new side by side, and keep a way back.' },
      { title: 'Ignoring Arabic, RTL and local compliance', p: 'Tools built elsewhere often treat Arabic and e-invoicing as an add-on. I test Arabic data, right-to-left screens and ZATCA or UAE e-invoicing from the first phase, not at go-live.' },
    ] as Pitfall[],
    startTitleA: 'How to start',
    startTitleB: 'working with me',
    startP:
      'Book a free 30-minute call and tell me which systems you run and what hurts most. If there is a fit, I send a written scope for the assessment with a fixed price. From there each phase is scoped and priced on its own, so you decide after every step whether to continue.',
    servicesLead: 'The fixed-price packages (system design, business systems, websites and mobile apps) are on the',
    servicesLink: 'services page',
    casesTitle: 'Related case studies',
    cases: [
      { href: '/projects/gonsure', text: 'An insurance CRM fed by signed webhook events' },
      { href: '/projects/ucofy', text: 'A used cooking oil platform: five connected apps, IoT sensors and an audit trail' },
      { href: '/projects/we-publishing', text: 'A multi-tenant education SaaS with full Arabic' },
      { href: '/projects/sufra-pro', text: 'A multi-branch restaurant SaaS with POS and inventory' },
    ] as CaseLink[],
    readTitle: 'Read next',
    reads: [
      { href: '/glossary/digital-transformation', text: 'What is digital transformation? (glossary)' },
      { href: '/blog/erp-integration-best-practices', text: 'ERP integration best practices' },
      { href: '/blog/e-invoicing-integration-guide-zatca-uae', text: 'E-invoicing integration guide for ZATCA and UAE PINT AE' },
      { href: '/blog/ai-agent-guardrails-approvals', text: 'AI agent guardrails: approve the action, not the chat' },
    ] as CaseLink[],
    faqTitleA: 'Questions',
    faqTitleB: 'before you start',
    faqs: [
      {
        q: 'What does digital transformation mean for a company in the UAE or Saudi Arabia?',
        a: 'In practice: systems that exchange data instead of people retyping it, processes that run automatically with approvals, reports you can trust, and then AI on top of that data. It is integration, process and data work done in phases, not a single software purchase.',
      },
      {
        q: 'How long does a digital transformation project take?',
        a: 'The assessment and process mapping together usually take 4 to 7 weeks. Integration and automation then run in phases of 6 to 16 weeks each, so the first working result arrives within the first few months, not at the end of a long programme.',
      },
      {
        q: 'What is data transformation, and does it come first?',
        a: 'Data transformation is the move from scattered spreadsheets and legacy systems to one data layer people trust: data migration, data quality rules, a named owner per data set, an integration platform, and reporting on top. In most projects, and in almost every government project, it comes first because nothing else works on bad data.',
      },
      {
        q: 'Do we need to replace our ERP?',
        a: 'Not by default. Usually the ERP is fine and the problem is how it connects to everything else. Replace it when the vendor no longer supports it, it cannot meet e-invoicing, or the process map shows it blocks the business. Even then, replace it in phases.',
      },
      {
        q: 'How does e-invoicing fit into digital transformation?',
        a: `It is the deadline that forces clean invoice data. In the UAE, large businesses start on 1 January 2027 and the rest on 1 July 2027 (${a(SRC.mofTimeline, 'Ministry of Finance')}). In Saudi Arabia, ZATCA connects taxpayers in waves (${a(SRC.zatcaPhases, 'ZATCA')}). The integration you build for it is the same layer the rest of the transformation uses.`,
      },
      {
        q: 'What changes when the client is a government entity?',
        a: `More is fixed up front. The entity sets its own security requirements and where data may be hosted, and I confirm them with its security team before design. Approvals take longer and involve more people. Arabic comes first in screens, documents and reports. Every decision, interface and test is documented for handover and audit. Data protection law matters too: the ${a(SRC.uaePdpl, "UAE's Federal Decree-Law No. 45 of 2021")} and ${a(SRC.sdaia, "Saudi Arabia's Personal Data Protection Law")} both set rules for transferring personal data outside the country, so I confirm which rules apply with the entity's legal team during the assessment.`,
      },
    ] as Faq[],
    finalTitleA: 'Start with',
    finalTitleB: 'a 30-minute call',
    finalP: 'Tell me what you run today and what has to change. You get a straight answer on where to start.',
    serviceName: 'Digital transformation consulting in the UAE and Saudi Arabia',
  },
  ar: {
    title: 'التحول الرقمي للشركات في الإمارات والسعودية',
    description:
      'التحول الرقمي للشركات في الإمارات والسعودية: خارطة طريق من 5 خطوات من مراجعة الأنظمة إلى وكلاء الذكاء الاصطناعي، ومواعيد الفوترة الإلكترونية وأسباب الفشل.',
    ticker: 'التحول الرقمي | الإمارات | السعودية | التكامل | البيانات | ذكاء اصطناعي بموافقات',
    crumbHome: 'الرئيسية',
    crumbServices: 'الخدمات',
    crumbSelf: 'التحول الرقمي',
    eyebrow: 'مستشار تحول رقمي في دبي',
    h1A: 'التحول الرقمي',
    h1B: 'للشركات في الإمارات والسعودية',
    answer:
      'التحول الرقمي للشركات في الخليج يعني عملياً أربعة أشياء بهذا الترتيب: أنظمتك تتبادل البيانات فيما بينها بدل أن ينقلها الموظفون يدوياً، والإجراءات المتكررة تعمل تلقائياً بموافقات واضحة، والأرقام في تقاريرك موثوقة، وبعدها فقط يأتي الذكاء الاصطناعي ليعمل فوق هذه البيانات. هو سلسلة من أعمال الربط وترتيب الإجراءات والبيانات، وليس صفقة شراء برنامج.',
    cred: 'أعمل على مشاريع تحول رقمي وتحول في البيانات لجهات حكومية وشبه حكومية وشركات خاصة في الخليج: تكامل الأنظمة، وربط ERP وCRM والفوترة الإلكترونية، ومنصات SaaS متعددة المستأجرين، ووكلاء ذكاء اصطناعي بخطوات موافقة.',
    ctaPrimary: 'احجز مكالمة مجانية 30 دقيقة',
    ctaSecondary: 'شاهد خارطة الطريق',
    whyTitleA: 'لماذا الآن',
    whyTitleB: 'في الإمارات والسعودية؟',
    whyDesc:
      'في البلدين حددت الجهات الرسمية مواعيد تُلزم كل نظام فوترة بإخراج بيانات منظمة ونظيفة. هذه هي المواعيد كما وردت في الصفحات الرسمية.',
    uaeTitle: 'التحول الرقمي في الإمارات',
    ksaTitle: 'التحول الرقمي في السعودية',
    uae: [
      {
        when: '1 يناير 2027',
        html: `تبدأ الشركات التي تبلغ إيراداتها السنوية 50 مليون درهم أو أكثر بتطبيق نظام الفوترة الإلكترونية، بعد تعيين مزود خدمة معتمد قبل 31 يوليو 2026. وبدأ البرنامج التجريبي في 1 يوليو 2026 (${a(SRC.mofTimeline, 'وزارة المالية الإماراتية')}).`,
      },
      {
        when: '1 يوليو 2027',
        html: `تلحق بها الشركات التي تقل إيراداتها عن 50 مليون درهم، بعد تعيين مزود خدمة قبل 31 مارس 2027 (${a(SRC.mofTimeline, 'وزارة المالية')}).`,
      },
      {
        when: '1 أكتوبر 2027',
        html: `تطبّق الجهات الحكومية المشمولة الفوترة الإلكترونية، بعد تعيين مزود خدمة قبل 31 مارس 2027 أيضاً (${a(SRC.mofTimeline, 'وزارة المالية')}).`,
      },
      {
        when: 'مستهدفات 2025',
        html: `وضعت ${a(SRC.uaeStrategy, 'استراتيجية حكومة الإمارات الرقمية 2025')} مستهدفات منها رقمنة 100% من الخدمات الحكومية من البداية إلى النهاية، وإنجاز 85% من المعاملات رقمياً.`,
      },
    ] as Fact[],
    ksa: [
      {
        when: '4 ديسمبر 2021',
        html: `ألزمت المرحلة الأولى من الفوترة الإلكترونية لدى هيئة الزكاة والضريبة والجمارك المكلفين المقيمين بإصدار الفواتير الإلكترونية وحفظها بحلول متوافقة (${a(SRC.zatcaPhases, 'مراحل التطبيق لدى الهيئة')}).`,
      },
      {
        when: 'منذ 1 يناير 2023',
        html: `تربط مرحلة الربط والتكامل أنظمة الفوترة بأنظمة الهيئة على موجات، وتبلّغ الهيئة كل موجة قبل ستة أشهر على الأقل (${a(SRC.zatcaPhases, 'هيئة الزكاة والضريبة والجمارك')}).`,
      },
      {
        when: '1 فبراير 2027',
        html: `تشمل الموجة الخامسة والعشرون المكلفين الذين تجاوزت إيراداتهم الخاضعة للضريبة 187,500 ريال في أي سنة من 2022 إلى 2025، وتقول الهيئة إنها ستبلغهم بالربط مع منصة فاتورة في موعد أقصاه 1 فبراير 2027 (${a(SRC.zatcaWave25, 'إعلان الموجة 25')}).`,
      },
      {
        when: 'البيانات',
        html: `تنشر سدايا نظام حماية البيانات الشخصية ولائحته التنفيذية، ولائحة مستقلة لنقل البيانات الشخصية خارج المملكة، وتضع حوكمة البيانات الوطنية في إطار رؤية 2030 (${a(SRC.sdaia, 'سدايا')}).`,
      },
    ] as Fact[],
    whyNote:
      'الفوترة الإلكترونية أوضح سبب للبدء: تُلزم كل نظام ERP ونقاط بيع وفوترة بإخراج بيانات منظمة في موعد محدد. إذا رتّبت الربط بين أنظمتك وبياناتك الأساسية مرة واحدة من أجلها، تكون قد أنجزت نصف العمل المذكور في بقية هذه الصفحة.',
    dataTitleA: 'تحول البيانات:',
    dataTitleB: 'من هنا يبدأ العمل الحقيقي',
    dataP:
      'المشاريع الحكومية وشبه الحكومية تبدأ من هنا في الغالب، ومعظم مشاريع القطاع الخاص كذلك. البيانات موزعة بين ملفات Excel، ونظام قديم لا يريد أحد الاقتراب منه، وثلاث نسخ مختلفة من قائمة العملاء. قبل أي منصة جديدة، المطلوب هو الانتقال من الملفات المتفرقة والأنظمة القديمة إلى طبقة بيانات واحدة يثق بها الجميع.',
    dataItems: [
      { t: 'ترحيل البيانات', p: 'تُنقل السجلات من الأنظمة القديمة والملفات وفق خريطة مكتوبة، مع تجربة كاملة ومطابقة للأعداد قبل التحويل النهائي.' },
      { t: 'جودة البيانات وملكيتها', p: 'لكل مجموعة بيانات أساسية (العملاء، الأصناف، الموردون، الموظفون) مالك معروف بالاسم، وقواعد واضحة لمن يضيف السجل ومن يعدّله.' },
      { t: 'طبقة تكامل واحدة', p: 'تتبادل الأنظمة البيانات عبر واجهات API وطوابير رسائل ومنصة تكامل حيث تناسب، بدل سكربتات متفرقة لا يعرف أحد مسارها.' },
      { t: 'التقارير ولوحات المتابعة', p: 'تُبنى على البيانات بعد تنظيفها، فتقرأ الإدارة رقماً واحداً لا ثلاثة أرقام.' },
      { t: 'البيانات العربية', p: 'أسماء وعناوين ومستندات تُحفظ ويُبحث فيها بشكل صحيح بالعربية والإنجليزية، وتقارير تُطبع من اليمين إلى اليسار.' },
    ],
    roadmapTitleA: 'خارطة الطريق',
    roadmapTitleB: 'التي أعمل بها',
    roadmapDesc: 'خمس خطوات، لكل منها مخرج واضح. المدد تقريبية لشركة متوسطة الحجم، ويحددها نطاق العمل المكتوب لحالتك.',
    steps: [
      {
        title: 'تقييم الأنظمة والإجراءات الحالية',
        sub: 'ما تعمل عليه اليوم',
        p: 'أراجع الأنظمة التي تعمل عليها، وكيف تنتقل البيانات بينها، وأين يعيد الموظفون إدخال البيانات أو يصدّرونها أو يلاحقون الموافقات يدوياً.',
        li: ['خريطة للأنظمة والتكاملات', 'الخطوات اليدوية الأكثر استهلاكاً للوقت', 'الفجوات في الفوترة الإلكترونية وحماية البيانات ودعم العربية', 'تقرير مختصر بالأولويات'],
        time: 'من 2 إلى 3 أسابيع',
      },
      {
        title: 'رسم الإجراءات وتحديد ملاك البيانات',
        sub: 'قبل اختيار أي أداة',
        p: 'للإجراءات الأهم نكتب الخطوات والقرارات والأنظمة المشاركة، ومن يملك كل مجموعة بيانات.',
        li: ['خرائط للإجراءات ذات الأولوية', 'مالك محدد لكل مجموعة بيانات أساسية', 'المعمارية المستهدفة وسجل القرارات', 'خطة على مراحل بنطاق ثابت لكل مرحلة'],
        time: 'من 2 إلى 4 أسابيع',
      },
      {
        title: 'الربط والأتمتة',
        sub: 'ERP وCRM والدفع والفوترة',
        p: 'نربط ERP وCRM وبوابات الدفع والفوترة الإلكترونية حتى تُدخل البيانات مرة واحدة. ونؤتمت الموافقات وتسليم المهام بأدوات أتمتة سير العمل أو منصة Low-code حين تكفي، وبكود مخصص حين لا تكفي.',
        li: ['تكاملات عبر API وطوابير رسائل مع إعادة المحاولة والسجلات', 'ربط الفوترة الإلكترونية: هيئة الزكاة في السعودية، ومزود معتمد في الإمارات', 'سير عمل مؤتمت بخطوات موافقة', 'دليل تشغيل لحالات توقف أي نظام'],
        time: 'من 6 إلى 16 أسبوعاً لكل مرحلة',
      },
      {
        title: 'البيانات والتقارير',
        sub: 'مصدر واحد لكل رقم',
        p: 'بعد ربط الأنظمة نبني طبقة التقارير فوق البيانات النظيفة، وتتحدث تلقائياً.',
        li: ['نموذج بيانات للتقارير', 'لوحات متابعة للإدارة والتشغيل', 'فحوصات لجودة البيانات وتنبيهات', 'تقارير بالعربية والإنجليزية'],
        time: 'من 4 إلى 8 أسابيع',
      },
      {
        title: 'مساعدات ووكلاء ذكاء اصطناعي بموافقات',
        sub: 'فوق بيانات نظيفة',
        p: 'هنا يصبح الذكاء الاصطناعي مجدياً: مساعدات تجيب من مستنداتك وبياناتك، ووكلاء يجهّزون الإجراء (مسودة فاتورة، طلب شراء، رد على عميل) ويوافق عليه موظف قبل أن يتغير أي شيء.',
        li: ['حالة استخدام واحدة تُجرّب مع مستخدمين فعليين', 'خطوة موافقة قبل أي إجراء يحرّك مالاً أو بيانات', 'سجل تدقيق لكل ما يفعله الوكيل', 'نتيجة مقاسة قبل التوسع'],
        time: 'تجربة من 4 إلى 6 أسابيع',
      },
    ] as Step[],
    failTitleA: 'أين تفشل',
    failTitleB: 'مشاريع التحول الرقمي',
    pitfalls: [
      { title: 'شراء البرنامج قبل إصلاح الإجراء', p: 'نظام جديد فوق إجراء قديم يعطيك المشاكل نفسها بتكلفة أعلى. أرسم الإجراء أولاً، ثم أختار الأداة على أساسه.' },
      { title: 'لا أحد يملك البيانات', p: 'حين لا يملك أحد قائمة العملاء، يحتفظ كل نظام بنسخته الخاصة. لكل مجموعة بيانات أساسية مالك محدد قبل بدء الترحيل.' },
      { title: 'الاستبدال دفعة واحدة', p: 'تحويل كل شيء في عطلة نهاية أسبوع واحدة هو الطريق المعتاد لتعطّل المشروع سنة كاملة. أستبدل على مراحل، وأشغّل القديم والجديد معاً، وأبقي طريقاً للرجوع.' },
      { title: 'تجاهل العربية والامتثال المحلي', p: 'كثير من الأدوات المصممة خارج المنطقة تعامل العربية والفوترة الإلكترونية كإضافة لاحقة. أختبر البيانات العربية والشاشات من اليمين إلى اليسار وفوترة الهيئة أو الإمارات من المرحلة الأولى، لا يوم الإطلاق.' },
    ] as Pitfall[],
    startTitleA: 'كيف نبدأ',
    startTitleB: 'العمل معاً',
    startP:
      'قبل أن تتعاقد مع شركة تحول رقمي على برنامج كامل، احجز مكالمة مجانية مدتها 30 دقيقة وأخبرني بالأنظمة التي تعمل عليها وأين المشكلة الأكبر. إذا كان هناك توافق، أرسل لك نطاق عمل مكتوباً لمرحلة التقييم بسعر ثابت. بعدها تُحدَّد كل مرحلة وتُسعَّر وحدها، فتقرر بعد كل خطوة إن كنت تريد الاستمرار.',
    servicesLead: 'الباقات بأسعار ثابتة (تصميم الأنظمة، أنظمة الأعمال، المواقع، تطبيقات الجوال) موجودة في',
    servicesLink: 'صفحة الخدمات',
    casesTitle: 'دراسات حالة ذات صلة',
    cases: [
      { href: '/projects/gonsure', text: 'نظام CRM للتأمين يستقبل أحداثاً عبر webhooks موقّعة' },
      { href: '/projects/ucofy', text: 'منصة لزيت الطهي المستعمل: خمسة تطبيقات مترابطة وحساسات IoT وسجل تدقيق' },
      { href: '/projects/we-publishing', text: 'منصة SaaS تعليمية متعددة المستأجرين بالعربية الكاملة' },
      { href: '/projects/sufra-pro', text: 'منصة SaaS للمطاعم متعددة الفروع مع نقاط البيع والمخزون' },
    ] as CaseLink[],
    readTitle: 'اقرأ أيضاً',
    reads: [
      { href: '/glossary/digital-transformation', text: 'ما هو التحول الرقمي؟ (قاموس المصطلحات)' },
      { href: '/blog/erp-integration-best-practices', text: 'أفضل ممارسات تكامل أنظمة ERP' },
      { href: '/blog/e-invoicing-integration-guide-zatca-uae', text: 'دليل ربط الفوترة الإلكترونية مع الهيئة وPINT AE' },
      { href: '/blog/ai-agent-guardrails-approvals', text: 'ضوابط وكلاء الذكاء الاصطناعي: الموافقة على الإجراء لا على المحادثة' },
    ] as CaseLink[],
    faqTitleA: 'أسئلة',
    faqTitleB: 'قبل أن تبدأ',
    faqs: [
      {
        q: 'ماذا يعني التحول الرقمي للشركات في الإمارات والسعودية؟',
        a: 'عملياً: أنظمة تتبادل البيانات بدل أن يعيد الموظفون إدخالها، وإجراءات تعمل تلقائياً بموافقات، وتقارير يمكن الوثوق بها، ثم ذكاء اصطناعي فوق هذه البيانات. هو عمل في التكامل والإجراءات والبيانات يُنجز على مراحل، وليس شراء برنامج واحد.',
      },
      {
        q: 'كم يستغرق مشروع التحول الرقمي؟',
        a: 'التقييم ورسم الإجراءات معاً يأخذان عادة من 4 إلى 7 أسابيع. بعدها يسير الربط والأتمتة على مراحل، كل مرحلة من 6 إلى 16 أسبوعاً، فتصل أول نتيجة عملية خلال الأشهر الأولى لا في نهاية برنامج طويل.',
      },
      {
        q: 'ما هو تحول البيانات، وهل يأتي أولاً؟',
        a: 'تحول البيانات هو الانتقال من ملفات Excel المتفرقة والأنظمة القديمة إلى طبقة بيانات واحدة موثوقة: ترحيل البيانات، وقواعد جودتها، ومالك محدد لكل مجموعة بيانات، ومنصة تكامل، وتقارير فوقها. في معظم المشاريع، وفي كل مشروع حكومي تقريباً، يأتي أولاً لأن لا شيء يعمل فوق بيانات سيئة.',
      },
      {
        q: 'هل نحتاج إلى استبدال نظام ERP؟',
        a: 'ليس بالضرورة. غالباً يكون نظام ERP سليماً والمشكلة في طريقة ربطه ببقية الأنظمة. استبدله حين يتوقف دعم المورد له، أو حين لا يستطيع تلبية الفوترة الإلكترونية، أو حين يُظهر رسم الإجراءات أنه يعطّل العمل. وحتى في هذه الحالة، استبدله على مراحل.',
      },
      {
        q: 'أين تقع الفوترة الإلكترونية من التحول الرقمي؟',
        a: `هي الموعد الذي يفرض بيانات فواتير نظيفة. في الإمارات تبدأ الشركات الكبيرة في 1 يناير 2027 والبقية في 1 يوليو 2027 (${a(SRC.mofTimeline, 'وزارة المالية')}). وفي السعودية تربط هيئة الزكاة والضريبة والجمارك المكلفين على موجات (${a(SRC.zatcaPhases, 'الهيئة')}). والتكامل الذي تبنيه من أجلها هو الطبقة نفسها التي يستخدمها بقية التحول.`,
      },
      {
        q: 'ما الذي يختلف حين يكون العميل جهة حكومية؟',
        a: `يُحسم الكثير مبكراً. تحدد الجهة متطلبات الأمن الخاصة بها ومكان استضافة البيانات، وأؤكدها مع فريق الأمن لديها قبل التصميم. الموافقات تأخذ وقتاً أطول ويشارك فيها عدد أكبر من الأشخاص. والعربية أولاً في الشاشات والمستندات والتقارير. وكل قرار وواجهة واختبار يُوثّق للتسليم والتدقيق. وقوانين حماية البيانات حاضرة أيضاً: ${a(SRC.uaePdpl, 'المرسوم بقانون اتحادي رقم 45 لسنة 2021 في الإمارات')} و${a(SRC.sdaia, 'نظام حماية البيانات الشخصية في السعودية')} يضعان قواعد لنقل البيانات الشخصية خارج الدولة، لذلك أتأكد مع الفريق القانوني للجهة من القواعد المنطبقة خلال مرحلة التقييم.`,
      },
    ] as Faq[],
    finalTitleA: 'ابدأ',
    finalTitleB: 'بمكالمة 30 دقيقة',
    finalP: 'أخبرني بما تعمل عليه اليوم وما يجب أن يتغير، وستحصل على إجابة واضحة عن نقطة البداية.',
    serviceName: 'استشارات التحول الرقمي في الإمارات والسعودية',
  },
}

const stripTags = (html: string) => html.replace(/<[^>]+>/g, '')

export async function generateMetadata({ params }: PageProps) {
  const { locale } = await params
  const c = locale === 'ar' ? CONTENT.ar : CONTENT.en
  const dates = staticPageDates(PATH)
  return buildMetadata({
    locale,
    path: PATH,
    title: c.title,
    description: c.description,
    type: 'article',
    publishedTime: dates.datePublished,
    modifiedTime: dates.dateModified,
  })
}

export default async function DigitalTransformationPage({ params }: PageProps) {
  const { locale } = await params
  setRequestLocale(locale)
  const ar = locale === 'ar'
  const c = ar ? CONTENT.ar : CONTENT.en
  // Arabic pages: isolate Latin runs (ERP, ZATCA, PINT AE) so punctuation stays in place. Display only.
  const t = (s: string) => (ar ? isolateLatin(s) : s)
  const h = (s: string) => (ar ? isolateLatinHtml(s) : s)
  const url = absoluteUrl(locale, PATH)
  const href = (p: string) => (ar ? `/ar${p}/` : `${p}/`)

  const serviceLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${url}#service`,
    name: c.serviceName,
    serviceType: 'Digital transformation consulting',
    description: c.description,
    url,
    provider: { '@id': PERSON_ID },
    areaServed: [
      { '@type': 'Country', name: 'United Arab Emirates', identifier: 'AE' },
      { '@type': 'Country', name: 'Saudi Arabia', identifier: 'SA' },
    ],
    availableLanguage: ['ar', 'en'],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: c.serviceName,
      itemListElement: c.steps.map(s => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: s.title, description: s.p },
      })),
    },
  }
  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${url}#faq`,
    inLanguage: locale,
    mainEntity: c.faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: stripTags(f.a) } })),
  }
  // The page is a long-form guide (og:type article): an Article with git-history dates, like /process/.
  const articleLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    '@id': `${url}#article`,
    headline: c.title,
    description: c.description,
    inLanguage: locale,
    url,
    mainEntityOfPage: url,
    image: `${appConfig.site.url}/og-card.png`,
    ...staticPageDates(PATH),
    author: personRef(),
    publisher: { '@id': PERSON_ID },
    about: { '@id': `${url}#service` },
  }
  const breadcrumbLd = breadcrumbJsonLd(locale, [
    [c.crumbHome, ''],
    [c.crumbServices, 'services'],
    [c.crumbSelf, PATH],
  ])

  return (
    <>
      <JsonLd data={[webPageJsonLd(locale, PATH, c.title, c.description), articleLd, serviceLd, faqLd, breadcrumbLd]} />
      <SiteTicker items={c.ticker} />
      <SiteNav active="services" />

      <header className="page-header dt-header">
        <div className="container">
          <nav className="dt-crumbs" aria-label={ar ? 'مسار التنقل' : 'Breadcrumb'}>
            <Link href="/">{c.crumbHome}</Link>
            <span aria-hidden="true">/</span>
            <Link href="/services">{c.crumbServices}</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{c.crumbSelf}</span>
          </nav>
          <div className="eyebrow">{c.eyebrow}</div>
          <h1 className="dt-h1">
            {c.h1A}<br />
            <span className="serif">{c.h1B}</span>
          </h1>
          <p>{t(c.answer)}</p>
          <p className="dt-cred">{t(c.cred)}</p>
          <div className="dt-hero-actions">
            <a href={appConfig.contact.cal} target="_blank" rel="noopener noreferrer" className="btn-big">
              {c.ctaPrimary} <span className="arrow"><Icon name="arrow-up-right" mirror={false} /></span>
            </a>
            <a href="#roadmap" className="btn-ghost">{c.ctaSecondary}</a>
          </div>
          <DtFigure pic="dubaiNight" ar={ar} className="dtm-hero" sizes="(max-width: 1200px) 100vw, 1136px" priority />
        </div>
      </header>

      {/* Why now: dated facts from the official pages */}
      <section className="dt-why">
        <div className="container">
          <h2 className="section-title">
            {c.whyTitleA} <span className="serif">{c.whyTitleB}</span>
          </h2>
          <p className="section-desc">{c.whyDesc}</p>
          <div className="dt-countries">
            {[
              { title: c.uaeTitle, facts: c.uae, pic: 'dubaiSunset' as const },
              { title: c.ksaTitle, facts: c.ksa, pic: 'riyadhNight' as const },
            ].map(col => (
              <div key={col.title} className="dt-country">
                <DtFigure pic={col.pic} ar={ar} sizes="(max-width: 768px) 100vw, 560px" />
                <h3>{col.title}</h3>
                <dl className="dt-facts">
                  {col.facts.map(f => (
                    <div key={f.when} className="dt-fact">
                      <dt>{f.when}</dt>
                      <dd dangerouslySetInnerHTML={{ __html: h(f.html) }} />
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
          <p className="dt-note">{t(c.whyNote)}</p>
        </div>
      </section>

      {/* Data transformation */}
      <section className="dt-data">
        <div className="container dt-data-grid">
          <div>
            <h2 className="section-title">
              {c.dataTitleA} <span className="serif">{c.dataTitleB}</span>
            </h2>
            <p className="section-desc">{t(c.dataP)}</p>
            <DtFigure pic="cables" ar={ar} sizes="(max-width: 1024px) 100vw, 480px" />
          </div>
          <ol className="dt-data-list">
            {c.dataItems.map(item => (
              <li key={item.t}>
                <h3>{t(item.t)}</h3>
                <p>{t(item.p)}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Roadmap */}
      <section id="roadmap">
        <div className="container">
          <h2 className="section-title">
            {c.roadmapTitleA} <span className="serif">{c.roadmapTitleB}</span>
          </h2>
          <p className="section-desc">{c.roadmapDesc}</p>
          <div className="dtm-strip">
            <DtFigure pic="hands" ar={ar} sizes="(max-width: 768px) 100vw, 560px" />
            <DtFigure pic="racks" ar={ar} sizes="(max-width: 768px) 100vw, 560px" />
          </div>
          <div className="process-list">
            {c.steps.map((s, i) => (
              <div key={s.title} className="process-row">
                <div className="process-num-big">{String(i + 1).padStart(2, '0')}</div>
                <div className="process-head">
                  <h3>{t(s.title)}</h3>
                  <div className="process-subtitle">{t(s.sub)}</div>
                </div>
                <div className="process-body">
                  <p>{t(s.p)}</p>
                  <ul>
                    {s.li.map(item => <li key={item}>{t(item)}</li>)}
                  </ul>
                </div>
                <div className="process-time">{s.time}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Where projects fail */}
      <section className="principles-section">
        <div className="container">
          <h2>{c.failTitleA} <span className="serif">{c.failTitleB}</span></h2>
          <div className="principles-grid dt-fail-grid">
            {c.pitfalls.map(p => (
              <div className="principle" key={p.title}>
                <h3>{t(p.title)}</h3>
                <p>{t(p.p)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How to start */}
      <section className="dt-start">
        <div className="container dt-start-grid">
          <div>
            <h2 className="section-title">
              {c.startTitleA} <span className="serif">{c.startTitleB}</span>
            </h2>
            <p className="section-desc">{t(c.startP)}</p>
            <p className="dt-services-line">
              {c.servicesLead} <Link href="/services">{c.servicesLink}</Link>.
            </p>
            <a href={appConfig.contact.cal} target="_blank" rel="noopener noreferrer" className="btn-big">
              {c.ctaPrimary} <span className="arrow"><Icon name="arrow-up-right" mirror={false} /></span>
            </a>
          </div>
          <div className="dt-links">
            <h3>{c.casesTitle}</h3>
            <ul>
              {c.cases.map(l => (
                <li key={l.href}><a href={href(l.href)}>{t(l.text)}</a></li>
              ))}
            </ul>
            <h3>{c.readTitle}</h3>
            <ul>
              {c.reads.map(l => (
                <li key={l.href}><a href={href(l.href)}>{t(l.text)}</a></li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="dt-faq">
        <div className="container">
          <h2 className="section-title">
            {c.faqTitleA} <span className="serif">{c.faqTitleB}</span>
          </h2>
          <FAQAccordion items={c.faqs.map(f => ({ q: t(f.q), a: h(f.a) }))} />
        </div>
      </section>

      <section className="mega-cta">
        <div className="container mega-cta-content">
          <h2>{c.finalTitleA} <span className="serif">{c.finalTitleB}</span></h2>
          <p>{c.finalP}</p>
          <div className="mega-cta-actions">
            <a href={appConfig.contact.cal} target="_blank" rel="noopener noreferrer" className="btn-big">
              {c.ctaPrimary} <span className="arrow"><Icon name="arrow-up-right" mirror={false} /></span>
            </a>
          </div>
        </div>
      </section>

      <SiteFooter headline="talk" />
    </>
  )
}
