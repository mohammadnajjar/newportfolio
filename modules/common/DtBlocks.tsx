import { Link } from '@/lib/i18n/navigation'
import Photo from './Photo'
import { PhotoStack } from './PhotoBlocks'
import { sitePhoto, type PhotoId } from '@/data/site-photos'
import { Icon } from '@/modules/icons'

/**
 * Digital transformation blocks shown on home, services, about and process.
 * Copy is general information about the work (no client names, no legal claims);
 * the facts and official sources live on /digital-transformation/.
 */

const PILLAR = '/digital-transformation' as never
const TERM = '/glossary/digital-transformation' as never

type Loc = 'en' | 'ar'

const COPY = {
  en: {
    tags: ['Data', 'Systems integration', 'Process', 'AI with approvals'],
    guide: 'Digital transformation in the UAE and Saudi Arabia',
    term: 'What is digital transformation?',
    home: {
      title1: 'Digital transformation',
      title2: 'for UAE and Saudi companies',
      p1: 'Most Gulf companies do not need a new platform first. They need their systems to talk to each other, their data in one place people trust, routine steps automated, and AI added only where a person approves the result.',
      p2: 'That is the work I help with from Dubai: data and reporting, systems integration (ERP, CRM, e-invoicing), process mapping and AI assistants with approval steps, in the UAE and Saudi Arabia.',
    },
    services: {
      title1: 'Digital transformation,',
      title2: 'inside the packages',
      p1: 'I do not sell transformation as a fifth package. The work sits inside the packages above. System design covers the review of your current systems, the target architecture, the data model and the integration design. Business systems covers the integration with ERP, CRM and e-invoicing, and AI assistants inside your workflows, with approvals.',
      p2: 'If you are not sure which package fits, book the free 30-minute call and we will place your case on the roadmap.',
    },
    about: {
      title1: 'Data and systems',
      title2: 'transformation',
      p1: 'Alongside building products, I help companies move from scattered files and disconnected systems to one clean data layer, connected systems and, where it makes sense, AI with approval steps.',
      p2: 'The work covers enterprise integration, ERP, CRM and e-invoicing connections, multi-tenant SaaS and AI agents, for companies in the UAE and Saudi Arabia.',
    },
    process: {
      title1: 'Digital transformation',
      title2: 'in this process',
      p: 'A transformation project follows the same six stages as any other project. This is where each step of the digital transformation roadmap lands.',
      note: 'General information about how I work, not legal advice. Regulatory dates and the official sources are on the digital transformation page.',
      steps: [
        { step: 'Stages 01 and 02', title: 'Assess current systems and processes', p: 'The discovery call and the proposal: what you run today, what hurts, and what the first phase should be.' },
        { step: 'Stage 03', title: 'Map processes and data owners', p: 'System design: the process map, the data model, who owns each data set and how the systems connect.' },
        { step: 'Stage 04', title: 'Integrate and automate', p: 'The build, with a demo every week, so each connection and automated step is seen working before the next one starts.' },
        { step: 'Stages 04 and 05', title: 'Data and reporting', p: 'Migration, data quality checks and the reports on top, tested before launch.' },
        { step: 'Stage 06 and after', title: 'AI assistants with approvals', p: 'Added once the data underneath is clean, with a person approving what the assistant does.' },
      ],
    },
  },
  ar: {
    tags: ['البيانات', 'ربط الأنظمة', 'الإجراءات', 'ذكاء اصطناعي بموافقات'],
    guide: 'التحول الرقمي في الإمارات والسعودية',
    term: 'ما هو التحول الرقمي؟',
    home: {
      title1: 'التحول الرقمي',
      title2: 'لشركات الإمارات والسعودية',
      p1: 'معظم الشركات في الخليج لا تحتاج منصة جديدة في البداية. تحتاج أن تتحدث أنظمتها مع بعضها، وأن تكون بياناتها في مكان واحد موثوق، وأن تعمل الخطوات الروتينية تلقائياً، وألا يدخل الذكاء الاصطناعي إلا حيث يوافق إنسان على النتيجة.',
      p2: 'هذا ما أساعد فيه من دبي: البيانات والتقارير، وربط الأنظمة (ERP وCRM والفوترة الإلكترونية)، ورسم الإجراءات، ومساعدات الذكاء الاصطناعي بخطوات موافقة، في الإمارات والسعودية.',
    },
    services: {
      title1: 'التحول الرقمي',
      title2: 'داخل الباقات',
      p1: 'لا أبيع التحول الرقمي كباقة خامسة. العمل موجود داخل الباقات أعلاه. باقة تصميم الأنظمة تغطي مراجعة أنظمتك الحالية والمعمارية المستهدفة ونموذج البيانات وتصميم الربط. وباقة الأنظمة التشغيلية تغطي الربط مع ERP وCRM والفوترة الإلكترونية، ومساعدات الذكاء الاصطناعي داخل سير عملك بخطوات موافقة.',
      p2: 'إن لم تكن متأكداً أي باقة تناسبك، احجز المكالمة المجانية (٣٠ دقيقة) وسنضع حالتك على خارطة الطريق.',
    },
    about: {
      title1: 'تحول الأنظمة',
      title2: 'والبيانات',
      p1: 'إلى جانب بناء المنتجات، أساعد الشركات على الانتقال من الملفات المتفرقة والأنظمة المنفصلة إلى طبقة بيانات واحدة نظيفة، وأنظمة مترابطة، وذكاء اصطناعي بخطوات موافقة حيث يناسب ذلك.',
      p2: 'يشمل العمل تكامل الأنظمة المؤسسية، وربط ERP وCRM والفوترة الإلكترونية، ومنصات SaaS متعددة المستأجرين، ووكلاء الذكاء الاصطناعي، لشركات في الإمارات والسعودية.',
    },
    process: {
      title1: 'التحول الرقمي',
      title2: 'ضمن هذه المنهجية',
      p: 'مشروع التحول الرقمي يمر بالمراحل الست نفسها كأي مشروع آخر. هذا موقع كل خطوة من خارطة طريق التحول الرقمي داخلها.',
      note: 'معلومات عامة عن طريقة عملي وليست استشارة قانونية. المواعيد التنظيمية والمصادر الرسمية في صفحة التحول الرقمي.',
      steps: [
        { step: 'المرحلتان ١ و٢', title: 'تقييم الأنظمة والإجراءات الحالية', p: 'مكالمة التعارف والعرض: ما الذي تشغّله اليوم، وما الذي يؤلم، وما الذي يجب أن تبدأ به المرحلة الأولى.' },
        { step: 'المرحلة ٣', title: 'رسم الإجراءات وتحديد ملاك البيانات', p: 'تصميم النظام: خريطة الإجراءات، ونموذج البيانات، ومن يملك كل مجموعة بيانات، وكيف تترابط الأنظمة.' },
        { step: 'المرحلة ٤', title: 'الربط والأتمتة', p: 'البناء مع عرض أسبوعي، فترى كل ربط وكل خطوة آلية تعمل قبل أن تبدأ التي بعدها.' },
        { step: 'المرحلتان ٤ و٥', title: 'البيانات والتقارير', p: 'ترحيل البيانات وفحص جودتها والتقارير فوقها، مع اختبار قبل الإطلاق.' },
        { step: 'المرحلة ٦ وما بعدها', title: 'مساعدات الذكاء الاصطناعي بموافقات', p: 'تُضاف حين تصبح البيانات تحتها نظيفة، وإنسان يوافق على ما يفعله المساعد.' },
      ],
    },
  },
} as const

function Links({ c }: { c: (typeof COPY)[Loc] }) {
  return (
    <div className="ph-split-links">
      <Link href={PILLAR} className="btn-ghost">
        {c.guide} <span className="arrow"><Icon name="arrow-up-right" mirror={false} /></span>
      </Link>
      <Link href={TERM} className="ph-text-link">{c.term}</Link>
    </div>
  )
}

function Tags({ c }: { c: (typeof COPY)[Loc] }) {
  return (
    <ul className="ph-split-tags">
      {c.tags.map(t => <li key={t}>{t}</li>)}
    </ul>
  )
}

function Split({
  locale, photoId, id, block, variant,
}: {
  locale: string
  photoId: PhotoId
  id?: string
  block: 'services' | 'about'
  variant?: 'tags'
}) {
  const l: Loc = locale === 'ar' ? 'ar' : 'en'
  const c = COPY[l]
  const b = c[block]
  return (
    <section className="ph-section" id={id}>
      <div className="container">
        <div className="ph-split">
          <Photo photo={sitePhoto(photoId, l)} className="ph-reveal" sizes="(max-width: 900px) 100vw, 520px" />
          <div className="ph-split-text">
            <h2>{b.title1} <span className="serif">{b.title2}</span></h2>
            <p>{b.p1}</p>
            <p>{b.p2}</p>
            {variant === 'tags' ? <Tags c={c} /> : null}
            <Links c={c} />
          </div>
        </div>
      </div>
    </section>
  )
}

/** Home: no photo. The headline takes one column and the text the other. */
export function DtHome({ locale }: { locale: string }) {
  const c = COPY[locale === 'ar' ? 'ar' : 'en']
  const b = c.home
  return (
    <section className="ph-section ph-tint" id="digital-transformation">
      <div className="container">
        <div className="ph-split ph-split-plain">
          <div className="ph-split-text">
            <h2>{b.title1} <span className="serif">{b.title2}</span></h2>
            <Tags c={c} />
          </div>
          <div className="ph-split-text">
            <p>{b.p1}</p>
            <p>{b.p2}</p>
            <Links c={c} />
          </div>
        </div>
      </div>
    </section>
  )
}
export function DtServices({ locale, photoId }: { locale: string; photoId: PhotoId }) {
  return <Split locale={locale} photoId={photoId} block="services" variant="tags" id="digital-transformation" />
}
export function DtAbout({ locale, photoId }: { locale: string; photoId: PhotoId }) {
  return <Split locale={locale} photoId={photoId} block="about" id="digital-transformation" />
}

export function DtProcess({ locale }: { locale: string }) {
  const l: Loc = locale === 'ar' ? 'ar' : 'en'
  const c = COPY[l]
  const p = c.process
  return (
    <section className="ph-section ph-tint" id="digital-transformation">
      <div className="container">
        <div className="ph-split ph-split-flip">
          <div className="section-intro" style={{ marginBottom: 0 }}>
            <h2 className="section-title">{p.title1} <span className="serif">{p.title2}</span></h2>
            <p className="section-desc">{p.p}</p>
          </div>
          <PhotoStack ids={['process-draw', 'process-notes']} locale={locale} />
        </div>
        <div className="dt-map">
          {p.steps.map(s => (
            <div className="dt-map-item" key={s.title}>
              <span className="dt-map-step">{s.step}</span>
              <h3>{s.title}</h3>
              <p>{s.p}</p>
            </div>
          ))}
        </div>
        <div className="ph-split-links">
          <Link href={PILLAR} className="btn-ghost">
            {c.guide} <span className="arrow"><Icon name="arrow-up-right" mirror={false} /></span>
          </Link>
          <Link href={TERM} className="ph-text-link">{c.term}</Link>
        </div>
        <p className="dt-note">{p.note}</p>
      </div>
    </section>
  )
}
