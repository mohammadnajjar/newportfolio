/**
 * Copy and questions for /tools/e-invoicing-readiness-check/ (EN + AR).
 *
 * Every question and next step restates a point already made in one of these posts, and
 * links back to it. Do not add deadlines, retention periods or legal requirements that the
 * posts do not state.
 *   content/blog/e-invoicing-integration-guide-zatca-uae.json
 *   content/blog/uae-e-invoicing-pint-ae-vs-zatca-clearance.json
 *   content/blog/multi-tenant-e-invoicing-zatca-uae.json
 *   content/blog/zatca-invoice-hash-chain-qr-tlv.json
 */
export type Country = 'ksa' | 'uae' | 'both'
export type Scope = 'all' | 'ksa' | 'uae'
export type Answer = 'yes' | 'no' | 'unsure'

export interface ReadinessQuestion {
  id: string
  scope: Scope
  /** Group shown above the question. */
  group: 'data' | 'process' | 'ksa' | 'uae'
  q: string
  /** Shown as a next step when the answer is no or unsure. */
  step: string
  link: { href: string; label: string }
}

export interface ReadinessLevel {
  min: number
  name: string
  text: string
}

export interface ReadinessUi {
  privacy: string
  countryLabel: string
  countries: Record<Country, string>
  groups: Record<ReadinessQuestion['group'], string>
  answers: Record<Answer, string>
  resultTitle: string
  resultEmpty: string
  progress: string
  score: string
  stepsTitle: string
  stepsNone: string
  unsureNote: string
  contactText: string
  contactLink: string
  reset: string
  disclaimer: string
  levels: ReadinessLevel[]
  questions: ReadinessQuestion[]
}

export interface ReadinessCopy {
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
  ui: ReadinessUi
  diffTitle1: string
  diffTitle2: string
  diffParas: string[]
  readTitle: string
  reads: Array<{ href: string; label: string }>
  faqTitle1: string
  faqTitle2: string
  faq: Array<{ q: string; a: string }>
  ctaTitle: string
  ctaDesc: string
  ctaBtn: string
}

const GUIDE = '/blog/e-invoicing-integration-guide-zatca-uae'
const PINT = '/blog/uae-e-invoicing-pint-ae-vs-zatca-clearance'
const MULTI = '/blog/multi-tenant-e-invoicing-zatca-uae'
const CHAIN = '/blog/zatca-invoice-hash-chain-qr-tlv'

const en: ReadinessCopy = {
  metaTitle: 'E-Invoicing Readiness Check for Saudi Arabia & UAE',
  metaDesc: 'Free e-invoicing readiness checklist for ZATCA in Saudi Arabia and PINT AE in the UAE. Answer 12 yes or no questions per country, get a level and next steps.',
  ticker: 'E-invoicing readiness | ZATCA Fatoora | UAE PINT AE | 12 questions | Nothing is stored',
  eyebrow: 'Free checklist',
  title1: 'E-invoicing',
  title2: 'readiness check',
  desc: 'Pick Saudi Arabia, the UAE or both, answer twelve yes or no questions per country about your ERP and invoices, and get a readiness level with the next steps that matter.',
  crumbHome: 'Home',
  crumbTools: 'Tools',
  crumbName: 'E-invoicing readiness check',
  appName: 'E-Invoicing Readiness Check (KSA & UAE)',
  ui: {
    privacy: 'Your answers stay on this page. Nothing is stored or sent, and reloading clears them.',
    countryLabel: 'Where do you issue invoices?',
    countries: { ksa: 'Saudi Arabia', uae: 'UAE', both: 'Both' },
    groups: {
      data: 'Invoice data',
      process: 'Process and testing',
      ksa: 'Saudi Arabia: ZATCA',
      uae: 'UAE: PINT AE',
    },
    answers: { yes: 'Yes', no: 'No', unsure: 'Not sure' },
    resultTitle: 'Your readiness',
    resultEmpty: 'Answer the questions to see your level. Each answer updates the result.',
    progress: '{done} of {total} answered',
    score: '{yes} of {total} in place',
    stepsTitle: 'Next steps',
    stepsNone: 'Every point on this list is in place. Run a review of the full flow, with real invoice types, before go-live.',
    unsureNote: 'Not sure counts as not yet in place. Finding out is the first step.',
    contactText: 'Want a second opinion on your plan?',
    contactLink: 'Get in touch',
    reset: 'Start over',
    disclaimer: 'This checklist is a planning aid based on my articles. It is not legal or tax advice. Confirm requirements and dates with ZATCA, the UAE Ministry of Finance and your tax adviser.',
    levels: [
      { min: 0, name: 'Early stage', text: 'Most of the groundwork is still ahead. Start with the data steps: they take longest and have nothing to do with XML.' },
      { min: 40, name: 'In progress', text: 'The basics are moving. Close the gaps below before you connect to the live endpoint or your provider.' },
      { min: 80, name: 'Well advanced', text: 'Most of the groundwork is in place. Close the remaining gaps and test the full flow with real invoice types.' },
    ],
    questions: [
      {
        id: 'structured', scope: 'all', group: 'data',
        q: 'Do your invoices and credit notes leave the ERP as structured data, not as PDF, scans or email?',
        step: 'A PDF sent by email is not an e-invoice. Plan the extract from your ERP into one canonical invoice that a machine can validate.',
        link: { href: GUIDE, label: 'What the integration actually is' },
      },
      {
        id: 'buyerVat', scope: 'all', group: 'data',
        q: 'Are the VAT numbers of your B2B customers stored and validated in the customer master?',
        step: 'Clean tax identities first: VAT numbers for every B2B buyer. This is usually the longest task and has nothing to do with XML.',
        link: { href: GUIDE, label: 'Clean this data first' },
      },
      {
        id: 'taxCodes', scope: 'all', group: 'data',
        q: 'Is every ERP tax code mapped to standard, zero-rated, exempt or out of scope, and reviewed by your tax adviser?',
        step: 'Map every ERP tax code to standard, zero-rated, exempt or out of scope, and have your tax adviser review the mapping.',
        link: { href: GUIDE, label: 'Tax codes and document types' },
      },
      {
        id: 'creditNotes', scope: 'all', group: 'data',
        q: 'Do you reverse invoices with credit notes that reference the original invoice and carry a reason, never with negative invoices?',
        step: 'Move reversals to credit notes linked to the original invoice, with a reason. PINT AE does not allow negative invoices, and ZATCA expects credit notes.',
        link: { href: GUIDE, label: 'No negative invoices' },
      },
      {
        id: 'locked', scope: 'all', group: 'process',
        q: 'Are issued invoices locked, so a correction is always a new document and never an edit?',
        step: 'Make "issued means locked" a rule in the ERP. An edited invoice means the regulator or the buyer holds a different document than your ledger.',
        link: { href: GUIDE, label: 'Failures I see most often' },
      },
      {
        id: 'status', scope: 'all', group: 'process',
        q: 'Does each invoice have a stored status, with an alert for stuck invoices and an owner for every rejection?',
        step: 'Store a status per invoice (sent, cleared or delivered, rejected, unknown), alert on invoices stuck in a non-final status, and give every rejection an owner.',
        link: { href: GUIDE, label: 'Go-live checklist' },
      },
      {
        id: 'tests', scope: 'all', group: 'process',
        q: 'Do you have test invoices for every tax case and document type you issue, not only one standard-rated invoice?',
        step: 'Build the test set from real invoice types, anonymised: each tax case and document type you issue, including mixed baskets with exempt lines and discounts.',
        link: { href: GUIDE, label: 'Test data that is too clean' },
      },
      {
        id: 'arabicNames', scope: 'ksa', group: 'ksa',
        q: 'Are the Arabic legal names of the seller and of your buyers stored in the ERP?',
        step: 'Saudi invoices need the seller\'s and buyer\'s Arabic legal names. Add them to the master data before mapping.',
        link: { href: GUIDE, label: 'Clean this data first' },
      },
      {
        id: 'ubl', scope: 'ksa', group: 'ksa',
        q: 'Can your system produce UBL 2.1 XML in ZATCA\'s profile for each invoice?',
        step: 'Plan the ZATCA adapter: UBL 2.1 XML in ZATCA\'s profile, built from the canonical invoice rather than straight from the ERP.',
        link: { href: MULTI, label: 'Jurisdiction adapters' },
      },
      {
        id: 'csid', scope: 'ksa', group: 'ksa',
        q: 'Is onboarding planned for each invoicing unit, with its own CSID, encrypted private keys and tracked certificate expiry?',
        step: 'Treat onboarding as a tracked workflow per device: CSR, compliance checks, production credentials (the CSID). Encrypt private keys with a key outside the database and alert before certificates expire.',
        link: { href: MULTI, label: 'Tenancy and keys' },
      },
      {
        id: 'chain', scope: 'ksa', group: 'ksa',
        q: 'Does your design sign one invoice at a time per device, so the hash chain cannot fork, and produce the QR code?',
        step: 'Seal invoices one at a time per device: lock the chain state, assign the counter, hash, sign and save in one short transaction, then submit in a separate job.',
        link: { href: CHAIN, label: 'ZATCA hash chain and QR TLV' },
      },
      {
        id: 'clearance', scope: 'ksa', group: 'ksa',
        q: 'Are clearance for standard B2B invoices and reporting for simplified B2C invoices built as separate flows?',
        step: 'Build two state machines: clearance, where the invoice waits on ZATCA before the buyer gets it, and reporting, where you issue first and report after.',
        link: { href: MULTI, label: 'Clearance for B2B, reporting for B2C' },
      },
      {
        id: 'asp', scope: 'uae', group: 'uae',
        q: 'Have you chosen the Accredited Service Provider (ASP) your ERP will connect to?',
        step: 'An ASP is mandatory in the UAE. Pick it early and ask how it handles your ERP, retries, archive and exports, and what a failed delivery looks like.',
        link: { href: PINT, label: 'What an ERP team should prepare now' },
      },
      {
        id: 'tin', scope: 'uae', group: 'uae',
        q: 'Do you store each UAE customer\'s TIN, their Peppol address, next to the TRN?',
        step: 'Add the TIN, which is the electronic address of UAE parties, next to the TRN for every customer, and validate both.',
        link: { href: PINT, label: 'What changes in the data' },
      },
      {
        id: 'pint', scope: 'uae', group: 'uae',
        q: 'Is your invoice data mapped to PINT AE and checked against the public validation rules before it reaches the ASP?',
        step: 'Build a mapping layer from your invoice to PINT AE, independent of the provider, and run the public Schematron rules against sample documents.',
        link: { href: PINT, label: 'PINT AE mapping' },
      },
      {
        id: 'async', scope: 'uae', group: 'uae',
        q: 'Can your invoice records hold asynchronous statuses such as submitted, delivered, rejected by the buyer\'s side and reported?',
        step: 'Add delivery and reporting states to your invoice table. Statuses come back asynchronously from the network, not from one blocking call.',
        link: { href: PINT, label: 'The 5-corner model in practice' },
      },
      {
        id: 'contract', scope: 'uae', group: 'uae',
        q: 'Does your ASP contract say who signs, who archives the invoices and for how long?',
        step: 'Read the provider contract for who signs, who archives and for how long. Do not assume, and keep an adapter layer so the ASP can be replaced.',
        link: { href: PINT, label: 'Signing and transport' },
      },
    ],
  },
  diffTitle1: 'Saudi Arabia vs',
  diffTitle2: 'the UAE',
  diffParas: [
    'In Saudi Arabia your system talks to ZATCA directly. Standard B2B invoices are cleared by ZATCA before the buyer receives them; simplified B2C invoices are issued first and reported after. Signing, the QR code and the hash chain are your job.',
    'The UAE uses a Peppol 5-corner model. Your system talks to your Accredited Service Provider, which delivers the invoice to the buyer\'s provider, and tax data goes to the Federal Tax Authority. Statuses come back asynchronously.',
    'The work on your side is mostly the same in both: structured invoice data, clean tax identities, credit notes instead of negative invoices, a status per invoice and tests for every invoice type. That is why most of the questions are shared.',
  ],
  readTitle: 'Related reading',
  reads: [
    { href: GUIDE, label: 'E-invoicing integration guide for ZATCA and UAE PINT AE' },
    { href: PINT, label: 'UAE PINT AE vs ZATCA clearance' },
    { href: MULTI, label: 'Multi-tenant e-invoicing for ZATCA and the UAE' },
    { href: '/glossary/e-invoicing', label: 'Glossary: e-invoicing' },
    { href: '/glossary/pint-ae', label: 'Glossary: PINT AE' },
    { href: '/tools/zatca-qr', label: 'Free tool: ZATCA QR generator and decoder' },
  ],
  faqTitle1: 'Common',
  faqTitle2: 'questions',
  faq: [
    {
      q: 'Does a high score mean I am compliant?',
      a: 'No. The checklist is a planning aid built from my articles on ZATCA and UAE e-invoicing. It is not legal or tax advice, and it does not check your invoices. Confirm the requirements that apply to you with ZATCA, the UAE Ministry of Finance and your tax adviser.',
    },
    {
      q: 'What is the main difference between ZATCA and UAE e-invoicing?',
      a: 'Where the invoice goes. In Saudi Arabia your system sends invoices to ZATCA, which clears standard B2B invoices before the buyer gets them. In the UAE you send invoices in PINT AE to your Accredited Service Provider, which delivers them on the Peppol network and reports tax data to the Federal Tax Authority.',
    },
    {
      q: 'When does UAE e-invoicing start?',
      a: 'The original Ministry of Finance announcement set a threshold of AED 50 million in annual revenue, with businesses at or above it implementing from 1 January 2027 and businesses below it from 1 July 2027. The Ministry has published later decisions since, so check the current timeline on the official MoF e-invoicing page before you plan around a date.',
    },
    {
      q: 'Should we build our own e-invoicing platform?',
      a: 'In the UAE an ASP is mandatory, so the question is how your ERP connects to it. In Saudi Arabia you can use your ERP vendor\'s module, a solution provider or your own platform. Build only if you serve many entities or tenants, or run several ERPs, and can own signing keys, certificates and tests for years. Otherwise buy, but keep your own canonical invoice and an adapter layer.',
    },
    {
      q: 'Are my answers saved?',
      a: 'No. The score is calculated in your browser. Nothing is stored, sent or tracked, and reloading the page clears your answers.',
    },
  ],
  ctaTitle: 'Planning a ZATCA or UAE e-invoicing rollout?',
  ctaDesc: 'Send me the ERP names and invoice volumes, and I will tell you where the work is.',
  ctaBtn: 'Get in touch',
}

const ar: ReadinessCopy = {
  metaTitle: 'فحص الجاهزية للفوترة الإلكترونية في السعودية والإمارات',
  metaDesc: 'قائمة مجانية لفحص جاهزيتك للفوترة الإلكترونية مع زاتكا في السعودية وPINT AE في الإمارات. أجب عن 12 سؤالاً بنعم أو لا واحصل على مستوى وخطوات تالية.',
  ticker: 'جاهزية الفوترة الإلكترونية | زاتكا فاتورة | PINT AE في الإمارات | 12 سؤالاً | لا يُحفظ شيء',
  eyebrow: 'قائمة فحص مجانية',
  title1: 'فحص الجاهزية',
  title2: 'للفوترة الإلكترونية',
  desc: 'اختر السعودية أو الإمارات أو كلتيهما، وأجب عن اثني عشر سؤالاً لكل دولة بنعم أو لا عن نظام ERP وفواتيرك، لتحصل على مستوى جاهزيتك والخطوات التالية الأهم.',
  crumbHome: 'الرئيسية',
  crumbTools: 'الأدوات',
  crumbName: 'فحص الجاهزية للفوترة الإلكترونية',
  appName: 'فحص الجاهزية للفوترة الإلكترونية (السعودية والإمارات)',
  ui: {
    privacy: 'إجاباتك تبقى في هذه الصفحة. لا يُحفظ أو يُرسل أي شيء، وإعادة تحميل الصفحة تمسحها.',
    countryLabel: 'أين تُصدر فواتيرك؟',
    countries: { ksa: 'السعودية', uae: 'الإمارات', both: 'كلتاهما' },
    groups: {
      data: 'بيانات الفواتير',
      process: 'الإجراءات والاختبار',
      ksa: 'السعودية: زاتكا',
      uae: 'الإمارات: PINT AE',
    },
    answers: { yes: 'نعم', no: 'لا', unsure: 'لست متأكداً' },
    resultTitle: 'مستوى جاهزيتك',
    resultEmpty: 'أجب عن الأسئلة ليظهر مستواك. تتحدث النتيجة مع كل إجابة.',
    progress: 'أجبت عن {done} من {total}',
    score: '{yes} من {total} جاهزة',
    stepsTitle: 'الخطوات التالية',
    stepsNone: 'كل نقطة في هذه القائمة جاهزة. راجع المسار كاملاً بأنواع فواتير حقيقية قبل الإطلاق.',
    unsureNote: 'إجابة "لست متأكداً" تُحسب كأنها غير جاهزة بعد، والخطوة الأولى أن تتأكد.',
    contactText: 'تريد رأياً ثانياً في خطتك؟',
    contactLink: 'تواصل معي',
    reset: 'ابدأ من جديد',
    disclaimer: 'هذه القائمة أداة للتخطيط مبنية على مقالاتي، وليست استشارة قانونية أو ضريبية. تأكد من المتطلبات والمواعيد مع زاتكا ووزارة المالية الإماراتية ومستشارك الضريبي.',
    levels: [
      { min: 0, name: 'مرحلة مبكرة', text: 'معظم العمل الأساسي ما زال أمامك. ابدأ بخطوات البيانات، فهي الأطول ولا علاقة لها بملفات XML.' },
      { min: 40, name: 'قيد التنفيذ', text: 'الأساسيات تتقدم. أغلق الفجوات أدناه قبل الربط مع البيئة الفعلية أو مع مزود الخدمة.' },
      { min: 80, name: 'متقدم', text: 'معظم العمل الأساسي جاهز. أغلق الفجوات المتبقية واختبر المسار كاملاً بأنواع فواتير حقيقية.' },
    ],
    questions: [
      {
        id: 'structured', scope: 'all', group: 'data',
        q: 'هل تخرج فواتيرك وإشعارات الدائن من نظام ERP كبيانات منظمة، لا كملفات PDF أو صور ممسوحة أو بريد إلكتروني؟',
        step: 'ملف PDF المرسل بالبريد ليس فاتورة إلكترونية. خطط لاستخراج الفاتورة من نظام ERP إلى نموذج فاتورة موحد يمكن للآلة التحقق منه.',
        link: { href: GUIDE, label: 'ما هو التكامل فعلاً' },
      },
      {
        id: 'buyerVat', scope: 'all', group: 'data',
        q: 'هل الأرقام الضريبية لعملائك من الشركات (B2B) مخزنة ومتحقق منها في بيانات العملاء؟',
        step: 'نظّف الهويات الضريبية أولاً: الرقم الضريبي لكل مشترٍ من الشركات. هذه عادة أطول مهمة، ولا علاقة لها بملفات XML.',
        link: { href: GUIDE, label: 'نظّف هذه البيانات أولاً' },
      },
      {
        id: 'taxCodes', scope: 'all', group: 'data',
        q: 'هل كل رمز ضريبي في نظام ERP مربوط بفئة: خاضع للنسبة الأساسية، أو نسبة صفرية، أو معفى، أو خارج النطاق، وراجعه مستشارك الضريبي؟',
        step: 'اربط كل رمز ضريبي في نظام ERP بإحدى الفئات: النسبة الأساسية، أو النسبة الصفرية، أو معفى، أو خارج النطاق، واطلب من مستشارك الضريبي مراجعة هذا الربط.',
        link: { href: GUIDE, label: 'الرموز الضريبية وأنواع المستندات' },
      },
      {
        id: 'creditNotes', scope: 'all', group: 'data',
        q: 'هل تعكس الفواتير بإشعارات دائن تشير إلى الفاتورة الأصلية ومعها سبب، ولا تستخدم الفواتير السالبة أبداً؟',
        step: 'انقل كل عمليات العكس إلى إشعارات دائن مرتبطة بالفاتورة الأصلية ومعها سبب. PINT AE لا يسمح بالفواتير السالبة، وزاتكا تتوقع إشعارات دائن.',
        link: { href: GUIDE, label: 'لا فواتير سالبة' },
      },
      {
        id: 'locked', scope: 'all', group: 'process',
        q: 'هل تُقفل الفاتورة بعد إصدارها، فيكون التصحيح دائماً مستنداً جديداً لا تعديلاً عليها؟',
        step: 'اجعل قاعدة "ما صدر يُقفل" جزءاً من نظام ERP. الفاتورة المعدلة بعد الإصدار تعني أن الجهة الرقابية أو المشتري يحمل مستنداً يختلف عن دفاترك.',
        link: { href: GUIDE, label: 'الأخطاء الأكثر تكراراً' },
      },
      {
        id: 'status', scope: 'all', group: 'process',
        q: 'هل لكل فاتورة حالة مخزنة، مع تنبيه للفواتير العالقة ومسؤول عن كل رفض؟',
        step: 'خزّن حالة لكل فاتورة (أُرسلت، اعتُمدت أو سُلّمت، رُفضت، غير معروفة)، ونبّه على الفواتير العالقة في حالة غير نهائية، واجعل لكل رفض مسؤولاً.',
        link: { href: GUIDE, label: 'قائمة ما قبل الإطلاق' },
      },
      {
        id: 'tests', scope: 'all', group: 'process',
        q: 'هل لديك فواتير اختبار لكل حالة ضريبية وكل نوع مستند تُصدره، لا فاتورة واحدة بالنسبة الأساسية فقط؟',
        step: 'ابنِ بيانات الاختبار من أنواع فواتير حقيقية بعد إخفاء هويتها: كل حالة ضريبية وكل نوع مستند تُصدره، ومنها سلال مختلطة فيها بند معفى وخصم.',
        link: { href: GUIDE, label: 'بيانات اختبار أنظف من الواقع' },
      },
      {
        id: 'arabicNames', scope: 'ksa', group: 'ksa',
        q: 'هل الأسماء القانونية العربية للبائع والمشترين مخزنة في نظام ERP؟',
        step: 'الفواتير السعودية تحتاج الاسم القانوني العربي للبائع والمشتري. أضفها إلى البيانات الأساسية قبل العمل على الربط.',
        link: { href: GUIDE, label: 'نظّف هذه البيانات أولاً' },
      },
      {
        id: 'ubl', scope: 'ksa', group: 'ksa',
        q: 'هل يستطيع نظامك إنتاج ملف UBL 2.1 XML وفق مواصفات زاتكا لكل فاتورة؟',
        step: 'خطط لمحوّل زاتكا: ملف UBL 2.1 XML وفق مواصفات زاتكا، يُبنى من نموذج الفاتورة الموحد لا من نظام ERP مباشرة.',
        link: { href: MULTI, label: 'محوّلات كل دولة' },
      },
      {
        id: 'csid', scope: 'ksa', group: 'ksa',
        q: 'هل خططت لتسجيل كل وحدة إصدار فواتير بمعرّف CSID خاص بها، مع تشفير المفاتيح الخاصة ومتابعة انتهاء الشهادات؟',
        step: 'اجعل التسجيل مساراً متابَعاً لكل جهاز: طلب الشهادة، وفحوص الامتثال، وبيانات الاعتماد للإنتاج (معرّف CSID). شفّر المفاتيح الخاصة بمفتاح خارج قاعدة البيانات، ونبّه قبل انتهاء الشهادات.',
        link: { href: MULTI, label: 'المستأجرون والمفاتيح' },
      },
      {
        id: 'chain', scope: 'ksa', group: 'ksa',
        q: 'هل يوقّع تصميمك فاتورة واحدة في كل مرة لكل جهاز، حتى لا تتفرع سلسلة البصمات، وينتج رمز QR؟',
        step: 'اختم الفواتير واحدة تلو الأخرى لكل جهاز: اقفل حالة السلسلة، وخصص العداد، واحسب البصمة، ووقّع واحفظ في معاملة قصيرة واحدة، ثم أرسل في مهمة منفصلة.',
        link: { href: CHAIN, label: 'سلسلة بصمات زاتكا ورمز QR' },
      },
      {
        id: 'clearance', scope: 'ksa', group: 'ksa',
        q: 'هل بُني اعتماد الفواتير الضريبية القياسية (B2B) والإبلاغ عن الفواتير المبسطة (B2C) كمسارين منفصلين؟',
        step: 'ابنِ مسارين: الاعتماد، حيث تنتظر الفاتورة زاتكا قبل أن تصل إلى المشتري، والإبلاغ، حيث تُصدر الفاتورة أولاً ثم تُبلغ عنها.',
        link: { href: MULTI, label: 'الاعتماد للشركات والإبلاغ للأفراد' },
      },
      {
        id: 'asp', scope: 'uae', group: 'uae',
        q: 'هل اخترت مزود الخدمة المعتمد (ASP) الذي سيتصل به نظام ERP لديك؟',
        step: 'مزود الخدمة المعتمد إلزامي في الإمارات. اختره مبكراً واسأله كيف يتعامل مع نظامك، وإعادة المحاولة، والأرشفة، والتصدير، وكيف يبدو فشل التسليم.',
        link: { href: PINT, label: 'ما الذي يجهّزه فريق ERP الآن' },
      },
      {
        id: 'tin', scope: 'uae', group: 'uae',
        q: 'هل تخزّن رقم TIN لكل عميل إماراتي، وهو عنوانه في شبكة Peppol، إلى جانب رقم TRN؟',
        step: 'أضف رقم TIN، وهو العنوان الإلكتروني للأطراف في الإمارات، إلى جانب رقم TRN لكل عميل، وتحقق من الاثنين.',
        link: { href: PINT, label: 'ما الذي يتغير في البيانات' },
      },
      {
        id: 'pint', scope: 'uae', group: 'uae',
        q: 'هل بيانات فواتيرك مربوطة بصيغة PINT AE ومفحوصة بقواعد التحقق المنشورة قبل وصولها إلى مزود الخدمة؟',
        step: 'ابنِ طبقة ربط من فاتورتك إلى PINT AE مستقلة عن المزود، وشغّل قواعد Schematron المنشورة على مستندات نموذجية.',
        link: { href: PINT, label: 'ربط البيانات بصيغة PINT AE' },
      },
      {
        id: 'async', scope: 'uae', group: 'uae',
        q: 'هل تستطيع سجلات الفواتير حفظ حالات غير متزامنة، مثل أُرسلت، وسُلّمت، ورفضها طرف المشتري، وأُبلغ عنها؟',
        step: 'أضف حالات التسليم والإبلاغ إلى جدول الفواتير. الحالات تعود من الشبكة بشكل غير متزامن، لا من طلب واحد ينتظر الرد.',
        link: { href: PINT, label: 'نموذج الأركان الخمسة عملياً' },
      },
      {
        id: 'contract', scope: 'uae', group: 'uae',
        q: 'هل يحدد عقد مزود الخدمة من يوقّع، ومن يؤرشف الفواتير، ولأي مدة؟',
        step: 'اقرأ عقد المزود لتعرف من يوقّع ومن يؤرشف ولأي مدة. لا تفترض شيئاً، وأبقِ طبقة محوّل تسمح باستبدال المزود.',
        link: { href: PINT, label: 'التوقيع والنقل' },
      },
    ],
  },
  diffTitle1: 'السعودية',
  diffTitle2: 'والإمارات',
  diffParas: [
    'في السعودية يتصل نظامك بزاتكا مباشرة. الفواتير الضريبية القياسية بين الشركات تعتمدها زاتكا قبل أن تصل إلى المشتري، والفواتير المبسطة للأفراد تُصدر أولاً ثم يُبلغ عنها. التوقيع ورمز QR وسلسلة البصمات من مسؤوليتك.',
    'الإمارات تعتمد نموذج Peppol بخمسة أركان. يتصل نظامك بمزود الخدمة المعتمد لديك، فيسلّم الفاتورة إلى مزود المشتري، وتذهب البيانات الضريبية إلى الهيئة الاتحادية للضرائب. والحالات تعود بشكل غير متزامن.',
    'العمل على جانبك متشابه في الحالتين: بيانات فواتير منظمة، وهويات ضريبية نظيفة، وإشعارات دائن بدل الفواتير السالبة، وحالة لكل فاتورة، واختبارات لكل نوع فاتورة. لهذا تشترك معظم الأسئلة بين البلدين.',
  ],
  readTitle: 'اقرأ أيضاً',
  reads: [
    { href: GUIDE, label: 'دليل ربط الفوترة الإلكترونية مع زاتكا وPINT AE' },
    { href: PINT, label: 'PINT AE في الإمارات مقابل اعتماد زاتكا' },
    { href: MULTI, label: 'الفوترة الإلكترونية متعددة المستأجرين لزاتكا والإمارات' },
    { href: '/glossary/e-invoicing', label: 'المسرد: الفوترة الإلكترونية' },
    { href: '/glossary/pint-ae', label: 'المسرد: PINT AE' },
    { href: '/tools/zatca-qr', label: 'أداة مجانية: مولد ومدقق QR زاتكا' },
  ],
  faqTitle1: 'أسئلة',
  faqTitle2: 'شائعة',
  faq: [
    {
      q: 'هل تعني الدرجة العالية أنني ملتزم بالمتطلبات؟',
      a: 'لا. القائمة أداة للتخطيط مبنية على مقالاتي عن زاتكا والفوترة الإلكترونية في الإمارات، وليست استشارة قانونية أو ضريبية، ولا تفحص فواتيرك. تأكد من المتطلبات التي تنطبق عليك مع زاتكا ووزارة المالية الإماراتية ومستشارك الضريبي.',
    },
    {
      q: 'ما الفرق الأساسي بين زاتكا والفوترة الإلكترونية في الإمارات؟',
      a: 'وجهة الفاتورة. في السعودية يرسل نظامك الفواتير إلى زاتكا، التي تعتمد الفواتير القياسية بين الشركات قبل وصولها إلى المشتري. وفي الإمارات ترسل الفواتير بصيغة PINT AE إلى مزود الخدمة المعتمد، الذي يسلّمها عبر شبكة Peppol ويرسل البيانات الضريبية إلى الهيئة الاتحادية للضرائب.',
    },
    {
      q: 'متى تبدأ الفوترة الإلكترونية في الإمارات؟',
      a: 'الإعلان الأصلي لوزارة المالية حدد عتبة 50 مليون درهم من الإيرادات السنوية، على أن تطبّق الشركات التي تبلغها أو تتجاوزها النظام من 1 يناير 2027، والشركات الأقل منها من 1 يوليو 2027. ونشرت الوزارة قرارات لاحقة منذ ذلك الحين، فراجع الجدول الحالي في صفحة الفوترة الإلكترونية الرسمية لوزارة المالية قبل أن تبني خطتك على تاريخ.',
    },
    {
      q: 'هل نبني منصة فوترة إلكترونية خاصة بنا؟',
      a: 'في الإمارات مزود الخدمة المعتمد إلزامي، فالسؤال هو كيف يتصل نظام ERP به. وفي السعودية يمكنك استخدام وحدة مزود نظام ERP، أو مزود حلول، أو منصتك الخاصة. ابنِ فقط إن كنت تخدم كيانات أو مستأجرين كثيرين، أو لديك عدة أنظمة ERP، وتستطيع امتلاك مفاتيح التوقيع والشهادات والاختبارات لسنوات. وإلا فاشترِ، لكن احتفظ بنموذج فاتورة موحد خاص بك وطبقة محوّل.',
    },
    {
      q: 'هل تُحفظ إجاباتي؟',
      a: 'لا. تُحسب النتيجة داخل متصفحك، ولا يُحفظ أو يُرسل أو يُتتبع أي شيء، وإعادة تحميل الصفحة تمسح إجاباتك.',
    },
  ],
  ctaTitle: 'تخطط لتطبيق الفوترة الإلكترونية مع زاتكا أو في الإمارات؟',
  ctaDesc: 'أرسل لي أسماء أنظمة ERP لديك وحجم الفواتير، وسأخبرك أين يكمن العمل.',
  ctaBtn: 'تواصل معي',
}

export const readinessCopy: Record<'en' | 'ar', ReadinessCopy> = { en, ar }

/** Questions that apply to a country choice. */
export function questionsFor(questions: ReadinessQuestion[], country: Country): ReadinessQuestion[] {
  return questions.filter(q => q.scope === 'all' || country === 'both' || q.scope === country)
}

/** Percentage of applicable questions answered yes, and the level it falls in. */
export function scoreReadiness(
  questions: ReadinessQuestion[],
  answers: Record<string, Answer | undefined>,
  levels: ReadinessLevel[],
) {
  const total = questions.length
  const yes = questions.filter(q => answers[q.id] === 'yes').length
  const done = questions.filter(q => answers[q.id]).length
  const pct = total ? Math.round((yes / total) * 100) : 0
  const level = [...levels].sort((a, b) => b.min - a.min).find(l => pct >= l.min) ?? levels[0]
  const gaps = questions.filter(q => answers[q.id] === 'no' || answers[q.id] === 'unsure')
  return { total, yes, done, pct, level, gaps }
}
