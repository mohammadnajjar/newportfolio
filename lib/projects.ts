import projectsOverlay from '@/content/projects.json'

export type Tone = '' | 'tone-accent' | 'tone-lime' | 'tone-blue' | 'tone-paper' | 'tone-ink'

export interface ProjectListing {
  slug: string
  title: string
  shortTitle?: string
  category: string
  description: string
  badge: string
  tone: Tone
  tags: string[]
  filterTags: string[]
  external?: string
  /** Card thumbnail shown on the Work page, e.g. /assets/projects/<slug>/card.webp */
  image?: string
}

export interface ProjectKpi { num: string; plus?: string; lbl: string; desc: string }

export interface ProjectDetail extends ProjectListing {
  year: string
  duration: string
  role: string
  summary: string
  liveUrl?: string
  /** Hero cover image, e.g. /assets/projects/<slug>/cover.webp. Falls back to coverInitial on a colour block. */
  cover?: string
  coverInitial: string
  details: { lbl: string; val: string; small?: string }[]
  narrative: {
    challenge: string[]
    architecture: string[]
    architectureBullets: string[]
    whatShipped: string[]
    whatShippedBullets: string[]
    outcome: string[]
  }
  kpis: ProjectKpi[]
  techStack: string[]
  /** Screenshot gallery. Items with `image` render the screenshot, the rest render a colour block with `label`. */
  gallery: { tone: Tone; label: string; image?: string }[]
  next: { slug: string; title: string }
  tickerItems: string
}

interface ListingStrings {
  category: string
  description: string
  badge: string
  /** Locale-specific card title, when it differs from the shared title */
  title?: string
  /** Locale-specific card tags, when they differ from the shared tags */
  tags?: string[]
}

/** Per-locale case study copy. Any field left out falls back to the listing or the defaults. */
interface CaseStudyStrings {
  title?: string
  category?: string
  year?: string
  duration?: string
  role?: string
  summary?: string
  challenge?: string[]
  architecture?: string[]
  architectureBullets?: string[]
  whatShipped?: string[]
  whatShippedBullets?: string[]
  outcome?: string[]
  kpis?: ProjectKpi[]
  tickerItems?: string
}

interface LocaleStrings {
  appsAndSaaS: Record<string, ListingStrings>
  websites: Record<string, ListingStrings>
  caseStudies: Record<string, CaseStudyStrings>
  details: { year: string; role: string; duration: string; category: string }
  defaults: {
    role: string
    duration: string
    challenge: string
    architecture: string
    architectureBullets: string[]
    whatShipped: string
    whatShippedBullets: string[]
    outcome: string
    kpiUptimeLbl: string
    kpiUptimeDesc: string
    kpiApiLbl: string
    kpiApiDesc: string
    kpiBugsLbl: string
    kpiBugsDesc: string
    kpiTrainLbl: string
    kpiTrainDesc: string
    galleryLabels: string[]
  }
  ucofy: {
    summary: string
    challenge: string[]
    architecture: string[]
    architectureBullets: string[]
    whatShipped: string[]
    whatShippedBullets: string[]
    outcome: string[]
    kpiAppsLbl: string
    kpiAppsDesc: string
    kpiUsersLbl: string
    kpiUsersDesc: string
    kpiEventsLbl: string
    kpiEventsDesc: string
    kpiUptimeLbl: string
    kpiUptimeDesc: string
    role: string
    duration: string
  }
}

const en: LocaleStrings = {
  appsAndSaaS: {
    'gonsure': { category: 'Insurance CRM · Event-driven · Multi-channel', description: 'Insurance lifecycle CRM ingesting GTM DataLayer events via HMAC-verified webhooks across a 14-module architecture. Tracks journeys across 6 stages and 30 substages in real time.', badge: '2026 Flagship' },
    'damin': { category: 'Insurance CRM · Lead Management', description: 'Lead management CRM with a centralized Stage Engine, 30+ substages, JSONB custom fields, bilingual UI, financial reporting, and Livewire Kanban boards.', badge: 'Lead Engine' },
    'we-publishing': { category: 'Education SaaS · Multi-tenant', description: 'Customized Laravel school SaaS with database-per-tenant architecture, digital book delivery, student portal, real-time chat, dashboards, and full Arabic translation.', badge: 'SaaS Platform' },
    'leadsbox': { category: 'AI Sales CRM · Multi-channel · Voice AI', description: 'AI-powered sales CRM that pulls leads from Facebook, Instagram, Google and TikTok into one unified inbox, auto-assigns them in 1.2s, and logs every call by voice. Built-in AI qualifies leads and schedules follow-ups so teams convert more and close faster.', badge: 'AI CRM' },
    'reparee': { category: 'Garage OS · Repair Lifecycle · Multi-module', description: 'The operating system for the modern garage, one platform running the full repair lifecycle: intake, technician dispatch, parts, billing and insights on a single auditable timeline. Trusted by workshops in 14 countries.', badge: 'Garage OS' },
    'ysl-robotics': { category: 'Robotics · Corporate · Distributor', description: 'Corporate platform for YS Lootah Robotics, the UAE destination for Unitree and Pudu robotics. Product showcase, capability overview, a robotics solution catalog and a lead-capture contact flow.', badge: 'Robotics' },
    'marah': { category: 'Mobile App · Farm Management · Marketplace', description: 'Farm and livestock management app connecting breeders, vets and traders, full herd management, an in-app marketplace, vet booking, and worker and task management, with five role types and full Arabic/English support.', badge: 'Mobile App' },
    'sufra-pro': { category: 'Restaurant SaaS · POS · Multi-tenant', description: 'All-in-one restaurant management SaaS, orders, POS and cashier (online and offline), kitchen display, inventory, delivery, loyalty and live analytics, multi-restaurant and multi-branch from a single dashboard with a modular add-on architecture.', badge: 'Restaurant SaaS' },
    'ucofy': { category: 'IoT · SaaS · Multi-role', description: 'Full digital platform managing the used cooking oil lifecycle in UAE. 5 integrated apps, IoT sensors, real-time tracking, regulator-grade audit trail.', badge: 'Flagship' },
    'yjoz': { category: 'Rental & Booking · Mobile', description: 'Rental & booking platform for iOS and Android. Led backend architecture and a Flutter team, serving thousands of active users across the UAE.', badge: 'Team Lead' },
    'lootah-islamic': { category: 'Islamic Finance · Mobile App', description: 'Sharia-compliant Islamic products marketplace. Built the backend API powering the iOS & Android app with product catalog, user auth, and order management.', badge: 'Backend' },
    'dirim': { category: 'E-commerce Ecosystem · Mobile', description: 'Multi-app e-commerce ecosystem: customer app, delivery app, and seller portal. Shared backend API, real-time order tracking, payment integration.', badge: 'Backend' },
    'lootah-biofuels': { category: 'Energy · Web & App', description: 'Corporate platform for a biofuel energy leader. Built the backend powering the mobile app plus the full corporate website at lootahbiofuels.com.', badge: 'Backend' },
    'stockart': { category: 'Art Marketplace · Mobile', description: 'Digital art marketplace connecting UAE artists with buyers. Built the API backend: listings, artist profiles, order flow, and admin panel at stockart.ae.', badge: 'Backend' },
    'carbonproof': { category: 'Carbon Credits · Blockchain', description: 'Carbon credit tokenization platform at cpt-token.com. Built the backend API handling token issuance, wallet management, and compliance reporting.', badge: 'Backend' },
    'khadoom': { category: 'On-demand Services · Mobile', description: 'On-demand home services platform with 3 apps: customer, serviceman, and provider. Built the full backend powering all three apps from a single API.', badge: 'Backend' },
    'luxam': { category: 'Oils · App + Dashboard', description: 'Mobile app and admin dashboard for Luxam Oils. Supervised and contributed to backend development, coordinating a cross-functional team to deliver iOS & Android on schedule.', badge: 'Led & Built' },
    'lootah-shop': { category: 'Retail · Mobile App + Dashboard', description: 'Fully owned end-to-end: designed and built the backend API, Flutter mobile app, and admin dashboard. The complete retail ecosystem for YS Lootah\'s shopping platform.', badge: 'Full Stack' },
    'lootah-ecommerce': { category: 'E-commerce · Mobile App', description: 'Backend API for Lootah\'s main e-commerce mobile app. Product catalog, cart, checkout, order management, and delivery tracking, all powered by a single robust API.', badge: 'Backend' },
    'offer123': { category: 'Deals & Offers · Mobile App', description: 'Deals and offers aggregator mobile app. Built the backend API handling merchant onboarding, offer listings, user targeting, and redemption tracking.', badge: 'Backend' },
  },
  websites: {
    'yslinvestments': { category: 'Holding Group · Corporate', description: 'Corporate website for yslinvestments.com, a diversified Dubai investment group. Multi-brand subsidiary pages, investor portal, press center.', badge: 'Corporate' },
    'zmkauto': { category: 'Automotive · UAE', description: 'Full digital platform for zmkauto.com in the UAE automotive industry. Inventory management, trade-in flow, lead routing, and reporting dashboards.', badge: 'Automotive' },
    'mindtrax': { category: 'AI / Tech · Web', description: 'AI-powered product website at mindtraxai.com. Full design and development, landing page, product showcase, and onboarding flow.', badge: 'AI' },
    'procurehub': { category: 'Procurement · B2B Platform', description: 'B2B procurement platform at procurehub.ae. Vendor management, RFQ flow, purchase order tracking, and admin dashboard.', badge: 'B2B' },
    'nottingham-mep': { category: 'MEP Engineering · Corporate', description: 'Corporate website for nottingham-mep.com. Project portfolio showcase, service catalog, team pages, and lead generation forms.', badge: 'Construction' },
    'dirim-mall': { category: 'Online Mall · E-commerce', description: 'Full-featured e-commerce mall website at dirim-mall.com. Multi-vendor catalog, shopping cart, checkout, seller dashboard, and delivery tracking.', badge: 'E-commerce' },
  },
  caseStudies: {
    'damin': {
      year: '2026 - present',
      duration: '02/2026 - present',
      role: 'Lead Engineer',
      summary: 'A lead-management CRM with a full Contact → Lead → Opportunity → Issue pipeline, a centralized Stage Engine, JSONB custom fields, financial reporting, and a bilingual UI.',
      challenge: ['The brokerage team needed strict stage governance, clear movement history, and a single operating pipeline from first contact to issue resolution.', 'They also needed bilingual workflows and reporting that generic CRMs rarely model well.'],
      architecture: ['Laravel 11 backed by PostgreSQL 15, with a central Stage Engine, JSONB-backed custom fields, and bilingual Livewire Kanban surfaces.'],
      architectureBullets: ['Central Stage Engine for transitions and history', 'JSONB custom fields system', 'RBAC across 4 roles with Spatie Permission', 'Kanban workflow plus operational and financial reports'],
      whatShipped: ['A production CRM for lead, opportunity, and issue management with reporting, permissions, and bilingual execution.'],
      whatShippedBullets: ['Contact → Lead → Opportunity → Issue pipeline', 'Finance, win/loss, pipeline value, team performance, and conversion funnel reporting', 'Livewire Kanban boards', 'Automated notifications and centralized history logging'],
      outcome: ['Standardized how the brokerage team handles leads, transitions, and reporting inside one measurable system.'],
      kpis: [
        { num: '30', plus: '+', lbl: 'Substages', desc: 'Granular pipeline control.' },
        { num: '4', lbl: 'Roles', desc: 'RBAC powered by Spatie Permission.' },
        { num: '5', lbl: 'Core Reports', desc: 'Financial, funnel, and performance reporting.' },
        { num: '2', lbl: 'Languages', desc: 'Full Arabic and English UI.' },
      ],
      tickerItems: 'CASE STUDY · DAMIN | INSURANCE CRM · LEAD MANAGEMENT | 2026 → PRESENT | 30+ SUBSTAGES · JSONB · BILINGUAL',
    },
    'gonsure': {
      year: '2026 - present',
      duration: '04/2026 - present',
      role: 'Solution Architect · Lead Engineer',
      summary: 'An insurance lifecycle CRM ingesting GTM DataLayer events through HMAC-verified webhooks across a 14-module modular architecture, tracking customers in real time across 6 stages and 30 substages.',
      challenge: ['Marketing and operations teams needed a CRM that understood behavioral events, not just manually entered leads.', 'The platform had to unify customer journey tracking, campaign logic, and operational follow-up without losing auditability.'],
      architecture: ['Laravel 11 modular monolith across 14 modules, backed by PostgreSQL and Livewire 4, with an HMAC-verified webhook ingestion layer for GTM DataLayer events.'],
      architectureBullets: ['HMAC-verified webhook gateway for behavioral events', 'Journey engine spanning 6 stages and 30 substages', 'Rule-based segmentation and campaign targeting', 'Multi-channel delivery across WhatsApp, SMS, and email'],
      whatShipped: ['A production insurance lifecycle CRM covering journey tracking, operations, campaign delivery, and reporting.'],
      whatShippedBullets: ['Rule-based segmentation', 'Multi-channel campaigns with opt-out enforcement', 'Automated case creation on critical events', 'KPI and funnel reporting with CSV/Excel export'],
      outcome: ['Unified marketing, journey, and case-management visibility inside one scalable operating system for the insurance team.'],
      kpis: [
        { num: '14', lbl: 'Modules', desc: 'Inside the modular architecture.' },
        { num: '6', lbl: 'Journey Stages', desc: 'Primary customer journey stages.' },
        { num: '30', plus: '+', lbl: 'Substages', desc: 'Fine-grained journey tracking.' },
        { num: '3', lbl: 'Channels', desc: 'WhatsApp, SMS, and email campaigns.' },
      ],
      tickerItems: 'CASE STUDY · GONSURE | INSURANCE CRM · EVENT-DRIVEN | 2026 → PRESENT | 14 MODULES · 6 STAGES · 30+ SUBSTAGES',
    },
    'leadsbox': {
      title: 'Leadsbox',
      category: 'AI Sales CRM · Web Platform',
      year: '2025',
      duration: '10 weeks',
      summary: 'AI-powered sales CRM at leadsbox.ae. A unified multi-channel inbox that captures leads from Meta, Google and TikTok, auto-assigns them in 1.2 seconds, logs every call by voice, and enforces follow-ups so no lead is ever wasted.',
      challenge: ['Sales teams were leaking revenue: leads scattered across Facebook, Instagram, Google and TikTok, slow first responses, and follow-ups that quietly fell through the cracks. Leadsbox had to capture every lead in one place and make sure none was ever forgotten.'],
      architecture: ['An AI-assisted CRM on a Laravel + Livewire core. Real-time ingestion from every ad channel, smart lead routing with auto-deduplication, and an on-device voice assistant that logs call outcomes in any language.'],
      architectureBullets: ['Multi-channel ingestion (Meta, Google, TikTok, web forms)', 'Smart routing with auto-deduplication', 'Voice-to-text call logging in any language', 'Push reminders for every follow-up'],
      whatShipped: ['A live sales platform used daily by 12,000+ agents, from solo closers to 200-seat call centres.'],
      whatShippedBullets: ['Unified multi-channel inbox', 'Instant lead auto-assignment (1.2s)', 'One-click call / WhatsApp / SMS / email', 'Enforced post-call updates', 'Real-time manager analytics'],
      outcome: ['Responses are faster, conversion is higher, and no lead slips through. New teams onboard in under a minute and close measurably more.'],
      kpis: [
        { num: '70', plus: '%', lbl: 'Faster Response', desc: 'Faster first-response time vs. the old workflow.' },
        { num: '3.4×', lbl: 'Conversion', desc: 'Higher conversion rate after switching to Leadsbox.' },
        { num: '12,000+', lbl: 'Agents Onboarded', desc: 'Sales agents active across teams of every size.' },
        { num: '60s', lbl: 'Setup Time', desc: 'To create an account and start working leads.' },
      ],
      tickerItems: 'CASE STUDY · LEADSBOX | AI SALES CRM · WEB PLATFORM | DUBAI · UAE · 2025 | LARAVEL · LIVEWIRE · AI',
    },
    'marah': {
      category: 'Mobile App · Farm Management',
      year: '2025',
      duration: '16 weeks',
      summary: 'Farm and livestock management app at com.lootah.marah. Connects breeders, vets and traders with full herd management, an in-app marketplace, vet booking, worker management and bilingual Arabic/English support.',
      challenge: ['Livestock farms ran on notebooks and phone calls, herd records, feed, medication, hired hands, and buying and selling all scattered. Marah had to put breeders, vets and traders on one platform covering the whole farm lifecycle, in Arabic and English.'],
      architecture: ['A Flutter app (Bloc/Cubit, Clean Architecture) on a Laravel REST API with Sanctum auth. Five distinct account types, breeder, vet, trader, worker and admin, each with its own dashboard, permissions and live chat.'],
      architectureBullets: ['Role-based access across 5 account types', 'Herd, feed, medication and vaccination records', 'In-app marketplace with cart, orders and reviews', 'Push notifications via OneSignal and Firebase'],
      whatShipped: ['A bilingual production app on Google Play, used daily by farm owners, vets and traders.'],
      whatShippedBullets: ['Full herd management and daily operations log', 'Vet directory, booking and medical records', 'Trader storefront, products and withdrawals', 'Worker sub-accounts with scoped permissions', 'OTP, Google and Apple sign-in'],
      outcome: ['Breeders run the entire farm from their phone, records, team, vets and the marketplace, with updates pushed instantly over the air.'],
      kpis: [
        { num: '9', plus: '+', lbl: 'Core Modules', desc: 'Herd, feed, meds, marketplace and more.' },
        { num: '5', lbl: 'Account Types', desc: 'Breeder, vet, trader, worker and admin.' },
        { num: '2', lbl: 'Languages', desc: 'Full Arabic and English with RTL.' },
        { num: '3', lbl: 'Sign-in Options', desc: 'OTP, Google and Apple.' },
      ],
      tickerItems: 'CASE STUDY · MARAH | FARM MANAGEMENT · MOBILE APP | GCC · 2025 | FLUTTER · LARAVEL · REST',
    },
    'reparee': {
      title: 'Reparee',
      category: 'Garage OS · Repair Platform',
      summary: 'The operating system for the modern garage. Reparee runs the full repair lifecycle, intake, technician dispatch, parts, billing and insights, on one auditable timeline, trusted by workshops in 14 countries.',
      challenge: ['Auto workshops were running on ten disconnected tools, paper job cards, spreadsheets for parts, separate billing. Reparee had to replace all of them with one platform covering the entire repair lifecycle on a single auditable timeline.'],
    },
    'sufra-pro': {
      category: 'Restaurant SaaS · POS Platform',
      year: '2026',
      duration: '20 weeks',
      summary: 'All-in-one restaurant management SaaS at sufrapro.roomtk.com. POS and cashier (online and offline), kitchen display, self-order kiosks, inventory, delivery, loyalty and live analytics, multi-restaurant and multi-branch from one dashboard.',
      challenge: ['Restaurants were stitching together a cashier, a kitchen screen, inventory and delivery from separate tools, and chains had no single view across branches. Sufra Pro had to run the whole operation, online and offline, from one multi-tenant dashboard.'],
      architecture: ['A modular Laravel 12 platform with a Livewire 3 + Alpine.js + Tailwind front end. Multi-tenant by subdomain, real-time order flow, and a desktop POS that works offline and syncs safely to the cloud when the connection returns.'],
      architectureBullets: ['Multi-tenant: a subdomain per restaurant', 'Real-time orders, KDS and multi-kitchen routing', 'Offline-first desktop POS with safe cloud sync', 'Modular add-ons, enable only what you need'],
      whatShipped: ['A production SaaS trusted by 120+ restaurants across Damascus, Aleppo and Homs.'],
      whatShippedBullets: ['POS, MultiPOS, kiosk and QR-code menus', 'Kitchen display and multi-kitchen routing', 'Inventory, suppliers and auto-reordering', 'Delivery, rider app and loyalty program', 'WhatsApp, SMS/OTP and Stripe payments'],
      outcome: ['Owners run one restaurant or a whole chain from a single dashboard, cashier to kitchen to delivery, with live analytics and an AI business-intelligence assistant.'],
      kpis: [
        { num: '120', plus: '+', lbl: 'Restaurants', desc: 'Live across Damascus, Aleppo and Homs.' },
        { num: 'Offline', lbl: 'Availability', desc: 'Desktop POS works without internet.' },
        { num: '12+', lbl: 'Add-on Modules', desc: 'Hotel, AI, loyalty, webhooks and more.' },
        { num: 'Multi', lbl: 'Branches', desc: 'Run a whole chain from one dashboard.' },
      ],
      tickerItems: 'CASE STUDY · SUFRA PRO | RESTAURANT SAAS · POS | MULTI-TENANT · 2026 | LARAVEL 12 · LIVEWIRE 3',
    },
    'we-publishing': {
      year: '2025 - 2026',
      duration: '12/2025 - 04/2026',
      role: 'Senior Full-Stack Engineer',
      summary: 'A customized Laravel 10 education SaaS with database-per-tenant architecture, four user tiers, digital book delivery, student portal features, real-time chat, dashboards, and full Arabic localization.',
      challenge: ['The platform needed deep tenant-specific customization, not a superficial school website refresh.', 'It had to support digital content, assignments, exams, student communication, and Arabic UX across the full product.'],
      architecture: ['Laravel 10 with database-per-tenant isolation, queue jobs, WebSockets via Pusher, and a Bootstrap 4 + jQuery front-end.'],
      architectureBullets: ['Database-per-tenant architecture', 'Four user tiers with separate portals', 'Digital book delivery via PDF, Flash, and Flipbook', 'Arabic localization plus OWASP-minded hardening'],
      whatShipped: ['A production-ready education SaaS tailored for school operations, content delivery, and role-specific workflows.'],
      whatShippedBullets: ['Digital library with licensing and curriculum-based assignment', 'Student portal for assignments, exams, and real-time chat', 'Reporting dashboards for school operations', 'Full Arabic translation across the product'],
      outcome: ['A more production-ready school SaaS across multi-tenant environments with a complete Arabic user experience and structured digital content delivery.'],
      kpis: [
        { num: '4', lbl: 'User Tiers', desc: 'Super Admin, School Admin, Teacher, and Student.' },
        { num: '3', lbl: 'Book Types', desc: 'PDF, Flash, and Flipbook delivery.' },
        { num: '1', plus: '00%', lbl: 'Arabic UI', desc: 'Full product localization.' },
        { num: '1', lbl: 'Multi-DB', desc: 'Database-per-tenant isolation.' },
      ],
      tickerItems: 'CASE STUDY · WE PUBLISHING | EDUCATION SAAS · MULTI-TENANT | 2025 → 2026 | 4 USER TIERS · DIGITAL LIBRARY',
    },
    'ysl-robotics': {
      category: 'Robotics · Corporate',
      summary: 'Corporate tech website for yslootahrobotics.com. Product showcase, capabilities overview, robotics solution catalog, and contact flow.',
    },
  },
  details: { year: 'Year', role: 'Role', duration: 'Duration', category: 'Category' },
  defaults: {
    role: 'Full-Stack',
    duration: '8 weeks',
    challenge: 'The client needed a production-grade platform built quickly without sacrificing engineering quality.',
    architecture: 'Modular monolith with clear domain boundaries. Laravel on the backend, Flutter on the front. CI/CD on day one.',
    architectureBullets: ['Domain-driven module split', 'Queue workers for heavy tasks', 'Idempotent API design', 'Observable from day one'],
    whatShipped: 'A full production system, used daily, with monitoring and a real admin panel.',
    whatShippedBullets: ['Auth + roles', 'Core feature flow', 'Admin dashboard', 'Real-time updates', 'Reporting & exports'],
    outcome: 'The platform is live, growing, and stable. Performance is well under target. Ops use it without my help.',
    kpiUptimeLbl: 'Uptime',
    kpiUptimeDesc: 'Production availability since launch.',
    kpiApiLbl: 'API ms',
    kpiApiDesc: 'P95 response time across all endpoints.',
    kpiBugsLbl: 'Critical Bugs',
    kpiBugsDesc: 'Reported in production over six months.',
    kpiTrainLbl: 'Days to Train',
    kpiTrainDesc: 'A new team member was productive in five.',
    galleryLabels: ['Dashboard', 'Mobile', 'Reports', 'Admin', 'Roles', 'Audit log'],
  },
  ucofy: {
    role: 'Tech Lead',
    duration: '14 months · ongoing',
    summary: 'Five integrated apps powering the entire used cooking oil collection lifecycle in the UAE, from IoT-enabled tank monitoring to driver dispatch, regulatory reporting, and end-of-pipe accountability.',
    challenge: [
      'Used cooking oil collection in UAE is a regulated industry. Every drop must be traceable from restaurant to refinery, with proof for the federal regulator.',
      'The legacy process: paper logs, WhatsApp photos, an Excel sheet that someone updates weekly. Lost data. Disputed pickups. Audit pain.',
    ],
    architecture: ['A modular Laravel backend serving five Flutter apps (admin web, driver mobile, restaurant mobile, supervisor tablet, regulator dashboard) plus an MQTT ingestion layer for IoT tank sensors.'],
    architectureBullets: [
      'Event-sourced collection log, every state change is auditable',
      'MQTT → queue worker pipeline ingesting 58k IoT events / day',
      'Role-based UI: drivers see jobs, supervisors see fleets, regulator sees the whole network',
      'Offline-first driver app with conflict-resolution sync',
    ],
    whatShipped: ['Five production apps used by drivers, restaurants, supervisors, and the regulator daily across the UAE.'],
    whatShippedBullets: [
      'Driver dispatch + route optimization',
      'IoT tank-level monitoring (real-time)',
      'Restaurant self-service portal',
      'Regulator audit dashboard with export',
      'Multi-language (AR / EN) across all surfaces',
    ],
    outcome: ['1,200+ active users, 58k events/day, and a clean compliance audit. The CFO stopped chasing weekly Excel reports.'],
    kpiAppsLbl: 'Apps in Production',
    kpiAppsDesc: 'Driver, restaurant, supervisor, admin, regulator.',
    kpiUsersLbl: 'Daily Active Users',
    kpiUsersDesc: 'Across all five apps in the field.',
    kpiEventsLbl: 'IoT Events / Day',
    kpiEventsDesc: 'MQTT messages ingested, queued, and stored.',
    kpiUptimeLbl: 'Uptime',
    kpiUptimeDesc: 'Since first production deployment.',
  },
}

const ar: LocaleStrings = {
  appsAndSaaS: {
    'gonsure': { category: 'تأمين · CRM · متعدد القنوات', description: 'نظام CRM لدورة حياة التأمين يستقبل أحداث GTM عبر webhooks موقعة HMAC ضمن بنية من ١٤ موديول، ويتتبع الرحلة عبر ٦ مراحل و٣٠ مرحلة فرعية لحظياً.', badge: 'المشروع الأحدث' },
    'damin': { category: 'تأمين · إدارة Leads', description: 'CRM لإدارة العملاء المحتملين مع Stage Engine مركزي و٣٠+ مرحلة فرعية وحقول JSONB مخصصة وواجهة ثنائية اللغة ولوحات Kanban.', badge: 'محرك مراحل' },
    'we-publishing': { category: 'تعليم · SaaS متعدد المستأجرين', description: 'تخصيص منصة Laravel تعليمية ببنية قاعدة بيانات لكل مستأجر، مع مكتبة كتب رقمية وبوابة طالب ودردشة فورية ولوحات تقارير وترجمة عربية كاملة.', badge: 'منصة SaaS' },
    'leadsbox': { category: 'CRM مبيعات بالذكاء الاصطناعي · متعدد القنوات', description: 'نظام CRM مدعوم بالذكاء الاصطناعي يجمع العملاء المحتملين من Facebook وInstagram وGoogle وTikTok في صندوق وارد موحّد، يوزّعهم تلقائياً خلال 1.2 ثانية، ويسجّل كل مكالمة صوتياً. ذكاء مدمج يؤهّل العملاء ويجدول المتابعات ليغلق الفريق صفقات أسرع وأكثر.', badge: 'CRM ذكي', tags: ['Laravel', 'Livewire', 'ذكاء اصطناعي', 'متعدد القنوات'] },
    'reparee': { category: 'نظام تشغيل للورش · دورة الإصلاح · متعدد الوحدات', description: 'نظام التشغيل للورشة الحديثة، منصة واحدة تدير دورة الإصلاح كاملة: الاستقبال، توزيع الفنيين، القطع، الفوترة والتحليلات على خط زمني واحد قابل للتدقيق. موثوق به في ورش بـ 14 دولة.', badge: 'نظام تشغيل للورش', tags: ['Laravel', 'Flutter', 'MySQL', 'لحظي'] },
    'ysl-robotics': { category: 'روبوتيك · موقع شركة · موزّع', description: 'منصة شركة YS Lootah Robotics، الوجهة الإماراتية لروبوتات Unitree وPudu. عرض المنتجات، استعراض القدرات، كتالوج حلول الروبوتات، ونموذج تواصل لالتقاط العملاء.', badge: 'روبوتيك' },
    'marah': { category: 'تطبيق جوال · إدارة مزارع · سوق إلكتروني', description: 'تطبيق لإدارة المزارع وتربية المواشي يربط المُربّين والأطباء البيطريين والتجّار، إدارة كاملة للقطيع، سوق إلكتروني، حجز الأطباء، وإدارة العمّال والمهام، مع خمسة أنواع حسابات ودعم كامل للعربية والإنجليزية.', badge: 'تطبيق جوال', title: 'مراح' },
    'sufra-pro': { category: 'نظام مطاعم SaaS · نقاط بيع · متعدد المستأجرين', description: 'نظام سحابي متكامل لإدارة المطاعم، الطلبات، نقطة البيع والكاشير (أونلاين وأوفلاين)، شاشة المطبخ، المخزون، التوصيل، الولاء والتحليلات اللحظية، متعدد المطاعم والفروع من لوحة واحدة بمعمارية وحدات.', badge: 'نظام مطاعم' },
    'ucofy': { category: 'إنترنت الأشياء · SaaS · متعدد الأدوار', description: 'منصة رقمية كاملة تدير دورة حياة زيت الطهي المستعمل في الإمارات. ٥ تطبيقات متكاملة، حساسات IoT، تتبع لحظي، سجل تدقيق بمستوى الجهات التنظيمية.', badge: 'الرئيسي' },
    'yjoz': { category: 'تأجير وحجز · جوال', description: 'منصة تأجير وحجز لـ iOS و Android. قدت معمارية الـ backend وفريق Flutter، تخدم آلاف المستخدمين النشطين عبر الإمارات.', badge: 'قائد فريق' },
    'lootah-islamic': { category: 'تمويل إسلامي · تطبيق جوال', description: 'سوق منتجات إسلامية متوافقة مع الشريعة. بنيت الـ API الخلفي لتطبيق iOS و Android مع كتالوج المنتجات والمصادقة وإدارة الطلبات.', badge: 'Backend' },
    'dirim': { category: 'منظومة تجارة إلكترونية · جوال', description: 'منظومة تجارة إلكترونية متعددة التطبيقات: تطبيق العميل، تطبيق التوصيل، وبوابة البائع. API مشترك، تتبع لحظي، تكامل مدفوعات.', badge: 'Backend' },
    'lootah-biofuels': { category: 'طاقة · ويب وتطبيق', description: 'منصة شركة لرائدة الطاقة الحيوية. بنيت الـ backend الذي يشغّل تطبيق الجوال بالإضافة إلى الموقع المؤسسي الكامل على lootahbiofuels.com.', badge: 'Backend' },
    'stockart': { category: 'سوق فني · جوال', description: 'سوق فن رقمي يربط فناني الإمارات بالمشترين. بنيت الـ API الخلفي: القوائم، ملفات الفنانين، تدفق الطلبات، ولوحة الإدارة على stockart.ae.', badge: 'Backend' },
    'carbonproof': { category: 'أرصدة كربون · بلوكتشين', description: 'منصة ترميز أرصدة الكربون على cpt-token.com. بنيت الـ API الذي يتعامل مع إصدار الرموز، إدارة المحفظة، وتقارير الامتثال.', badge: 'Backend' },
    'khadoom': { category: 'خدمات حسب الطلب · جوال', description: 'منصة خدمات منزلية حسب الطلب بـ ٣ تطبيقات: العميل، العامل، ومزود الخدمة. بنيت الـ backend الكامل لتشغيل كل التطبيقات الثلاثة من API واحد.', badge: 'Backend' },
    'luxam': { category: 'زيوت · تطبيق + لوحة إدارة', description: 'تطبيق جوال ولوحة إدارة لـ Luxam Oils. أشرفت وساهمت في تطوير الـ backend، ونسّقت فريقاً متعدد الوظائف لتسليم iOS و Android في الموعد.', badge: 'قيادة وبناء' },
    'lootah-shop': { category: 'تجزئة · تطبيق + لوحة', description: 'مملوك بالكامل من البداية للنهاية: صممت وبنيت الـ API الخلفي وتطبيق Flutter ولوحة الإدارة. منظومة التجزئة الكاملة لمنصة تسوق YS لوتاه.', badge: 'متكامل' },
    'lootah-ecommerce': { category: 'تجارة إلكترونية · تطبيق جوال', description: 'API خلفي لتطبيق Lootah الرئيسي للتجارة الإلكترونية. كتالوج، سلة، دفع، إدارة طلبات، تتبع توصيل، كل ذلك مدعوم بـ API قوي واحد.', badge: 'Backend' },
    'offer123': { category: 'عروض وخصومات · تطبيق جوال', description: 'تطبيق تجميع عروض وخصومات. بنيت الـ API الخلفي للتعامل مع تسجيل التجار، قوائم العروض، استهداف المستخدمين، وتتبع الاسترداد.', badge: 'Backend' },
  },
  websites: {
    'yslinvestments': { category: 'مجموعة قابضة · شركات', description: 'موقع شركة yslinvestments.com، مجموعة استثمارية متنوعة في دبي. صفحات شركات تابعة متعددة، بوابة مستثمرين، مركز إعلامي.', badge: 'شركات' },
    'zmkauto': { category: 'سيارات · الإمارات', description: 'منصة رقمية كاملة لـ zmkauto.com في قطاع السيارات الإماراتي. إدارة المخزون، تدفق المقايضة، توجيه العملاء، ولوحات تقارير.', badge: 'سيارات' },
    'mindtrax': { category: 'ذكاء اصطناعي / تقنية · ويب', description: 'موقع منتج بالذكاء الاصطناعي على mindtraxai.com. تصميم وتطوير كامل، صفحة هبوط، عرض منتج، وتدفق ترحيب.', badge: 'AI' },
    'procurehub': { category: 'مشتريات · منصة B2B', description: 'منصة مشتريات B2B على procurehub.ae. إدارة الموردين، تدفق طلبات الأسعار، تتبع أوامر الشراء، ولوحة إدارة.', badge: 'B2B' },
    'nottingham-mep': { category: 'هندسة MEP · شركات', description: 'موقع شركة nottingham-mep.com. عرض معرض المشاريع، كتالوج الخدمات، صفحات الفريق، ونماذج توليد العملاء.', badge: 'إنشاءات' },
    'dirim-mall': { category: 'سوق إلكتروني · تجارة', description: 'موقع سوق إلكتروني كامل الميزات على dirim-mall.com. كتالوج متعدد البائعين، سلة تسوق، دفع، لوحة بائع، وتتبع توصيل.', badge: 'تجارة إلكترونية' },
  },
  caseStudies: {
    'damin': {
      year: '2026 - present',
      duration: 'من 02/2026 حتى الآن',
      role: 'قائد بناء النظام',
      summary: 'CRM لإدارة العملاء المحتملين والتأمين مع Pipeline كامل من Contact إلى Issue، ومحرك مراحل مركزي وحقول JSONB مخصصة وتقارير مالية وتحويلية وواجهة ثنائية اللغة.',
      challenge: ['احتاج فريق الوساطة نظاماً يفرض انتقالات صحيحة بين المراحل مع سجل تاريخي واضح لكل حركة.', 'كما احتاجوا تقارير مالية وتحويلية مخصصة لا توفرها الأنظمة الجاهزة بسهولة.'],
      architecture: ['Laravel 11 مع Stage Engine مركزي، و PostgreSQL 15 وحقول JSONB مخصصة وواجهات Livewire Kanban ولوحة ثنائية اللغة.'],
      architectureBullets: ['Stage Engine للتنقلات والتاريخ', 'JSONB custom fields system', 'RBAC عبر ٤ أدوار باستخدام Spatie Permission', 'لوحات Kanban وتقارير تشغيلية ومالية'],
      whatShipped: ['نظام CRM كامل لإدارة الـ leads والفرص والقضايا مع تقارير وتحكم أدوار وواجهة عربية/إنجليزية.'],
      whatShippedBullets: ['Pipeline من Contact إلى Issue', 'تقارير Finance و Win/Loss و Pipeline Value و Team Performance و Conversion Funnel', 'Livewire Kanban boards', 'إشعارات وتاريخ تغيرات مركزي'],
      outcome: ['توحيد طريقة تعامل الفريق مع الـ leads والتقارير ضمن نظام واحد واضح وقابل للقياس.'],
      kpis: [
        { num: '30', plus: '+', lbl: 'مراحل فرعية', desc: 'تفصيل دقيق للـ pipeline.' },
        { num: '4', lbl: 'أدوار', desc: 'RBAC عبر Spatie Permission.' },
        { num: '5', lbl: 'تقارير أساسية', desc: 'تقارير مالية وتحويلية وتشغيلية.' },
        { num: '2', lbl: 'لغات', desc: 'واجهة عربية وإنجليزية كاملة.' },
      ],
      tickerItems: 'CASE STUDY · DAMIN | INSURANCE CRM · LEAD MANAGEMENT | 2026 → PRESENT | 30+ SUBSTAGES · JSONB · BILINGUAL',
    },
    'gonsure': {
      year: '2026 - present',
      duration: 'من 04/2026 حتى الآن',
      role: 'مهندس معماري · قائد تقني',
      summary: 'نظام CRM لدورة حياة التأمين يستقبل أحداث GTM عبر webhooks موقعة HMAC ضمن بنية معيارية من ١٤ موديول، ويتتبع رحلة العميل لحظياً عبر ٦ مراحل و٣٠ مرحلة فرعية.',
      challenge: ['فرق التسويق والعمليات احتاجت CRM يفهم سلوك العميل الفعلي من الأحداث، لا مجرد Leads تُدخل يدوياً.', 'كان المطلوب ربط الرحلة الكاملة من الإشارة التسويقية إلى الحالة التشغيلية مع أتمتة واضحة وتتبّع كامل.'],
      architecture: ['Laravel 11 بهيكلية معيارية من ١٤ موديول، مع PostgreSQL و Livewire 4 وطبقة webhook تتحقق من HMAC لأحداث GTM DataLayer.'],
      architectureBullets: ['بوابة webhooks موقعة بـ HMAC', 'محرك مراحل عبر ٦ مراحل و٣٠ مرحلة فرعية', 'تقسيم rule-based للجمهور والحملات', 'تنفيذ متعدد القنوات عبر WhatsApp و SMS و Email'],
      whatShipped: ['CRM تشغيلي كامل لإدارة رحلة العميل التأمينية من الحدث التسويقي حتى المتابعة والحملات والتقارير.'],
      whatShippedBullets: ['تقسيم rule-based', 'حملات متعددة القنوات مع opt-out enforcement', 'إنشاء حالات تلقائي للأحداث الحرجة', 'تقارير KPI و Funnel مع CSV/Excel export'],
      outcome: ['وحدة رؤية تشغيلية موحّدة للرحلة كاملة، مع ربط واضح بين التسويق والمتابعة والحالات في نظام واحد قابل للتوسع.'],
      kpis: [
        { num: '14', lbl: 'موديولات', desc: 'ضمن الهيكلية الأساسية للمنتج.' },
        { num: '6', lbl: 'مراحل الرحلة', desc: 'المسار الرئيسي للعميل.' },
        { num: '30', plus: '+', lbl: 'مراحل فرعية', desc: 'تفصيلات الحالة ضمن الرحلة.' },
        { num: '3', lbl: 'قنوات', desc: 'WhatsApp و SMS و Email.' },
      ],
      tickerItems: 'CASE STUDY · GONSURE | INSURANCE CRM · EVENT-DRIVEN | 2026 → PRESENT | 14 MODULES · 6 STAGES · 30+ SUBSTAGES',
    },
    'leadsbox': {
      title: 'Leadsbox',
      category: 'CRM مبيعات · منصة ويب',
      year: '2025',
      duration: '١٠ أسابيع',
      summary: 'نظام CRM مدعوم بالذكاء الاصطناعي على leadsbox.ae. صندوق وارد موحّد متعدد القنوات يلتقط العملاء المحتملين من Meta وGoogle وTikTok، يوزّعهم تلقائياً خلال 1.2 ثانية، يسجّل كل مكالمة صوتياً، ويفرض المتابعات حتى لا يضيع أي عميل.',
      challenge: ['كانت فرق المبيعات تخسر الإيرادات: عملاء محتملون مبعثرون عبر Facebook وInstagram وGoogle وTikTok، استجابة بطيئة، ومتابعات تضيع بصمت. كان على Leadsbox أن يجمع كل عميل في مكان واحد ويضمن ألا يُنسى أحد.'],
      architecture: ['CRM مدعوم بالذكاء الاصطناعي على نواة Laravel + Livewire. استقبال لحظي من كل قنوات الإعلانات، توزيع ذكي مع إزالة التكرار تلقائياً، ومساعد صوتي يسجّل نتائج المكالمات بأي لغة.'],
      architectureBullets: ['استقبال متعدد القنوات (Meta، Google، TikTok، نماذج الويب)', 'توزيع ذكي مع إزالة التكرار تلقائياً', 'تسجيل المكالمات صوتياً بأي لغة', 'تذكيرات فورية لكل متابعة'],
      whatShipped: ['منصة مبيعات حية يستخدمها أكثر من 12,000 وكيل يومياً، من المغلِق الفردي إلى مراكز اتصال بـ 200 مقعد.'],
      whatShippedBullets: ['صندوق وارد موحّد متعدد القنوات', 'إسناد فوري للعملاء (1.2 ثانية)', 'تواصل بنقرة: اتصال / واتساب / SMS / بريد', 'تحديثات إلزامية بعد كل مكالمة', 'تحليلات لحظية للمدير'],
      outcome: ['استجابة أسرع، تحويل أعلى، ولا عميل يضيع. الفرق الجديدة تبدأ خلال أقل من دقيقة وتغلق صفقات أكثر بشكل ملموس.'],
      kpis: [
        { num: '70', plus: '%', lbl: 'استجابة أسرع', desc: 'أسرع في زمن أول استجابة مقارنة بالسابق.' },
        { num: '3.4×', lbl: 'التحويل', desc: 'معدل تحويل أعلى بعد التحوّل إلى Leadsbox.' },
        { num: '12,000+', lbl: 'وكلاء', desc: 'وكيل مبيعات نشط عبر فرق بكل الأحجام.' },
        { num: '60s', lbl: 'زمن الإعداد', desc: 'لإنشاء حساب والبدء في العمل.' },
      ],
      tickerItems: 'CASE STUDY · LEADSBOX | CRM مبيعات · منصة ويب | DUBAI · UAE · 2025 | LARAVEL · LIVEWIRE · AI',
    },
    'marah': {
      title: 'Marah',
      category: 'إدارة مزارع · تطبيق جوال',
      year: '2025',
      duration: '١٦ أسبوعاً',
      summary: 'تطبيق متكامل لإدارة المزارع وتربية المواشي على com.lootah.marah. يربط المُربّين والأطباء البيطريين والتجّار، مع إدارة كاملة للقطيع، سوق إلكتروني، حجز الأطباء، إدارة العمّال، ودعم كامل للعربية والإنجليزية.',
      challenge: ['كانت المزارع تعمل بالدفاتر والمكالمات، سجلات القطيع، الأعلاف، الأدوية، العمّال، والبيع والشراء كلها مبعثرة. كان على مراح أن يجمع المُربّين والأطباء البيطريين والتجّار في منصة واحدة تغطي دورة المزرعة كاملة، بالعربية والإنجليزية.'],
      architecture: ['تطبيق Flutter (نمط Bloc/Cubit، Clean Architecture) على واجهة Laravel REST مع مصادقة Sanctum. خمسة أنواع حسابات، مُربّي، طبيب، تاجر، عامل، وإدارة، لكل منها لوحته وصلاحياته ومحادثته المباشرة.'],
      architectureBullets: ['وصول حسب الدور لخمسة أنواع حسابات', 'سجلات القطيع والأعلاف والأدوية والتطعيمات', 'سوق داخل التطبيق مع سلة وطلبات وتقييمات', 'إشعارات فورية عبر OneSignal وFirebase'],
      whatShipped: ['تطبيق إنتاجي ثنائي اللغة على Google Play، يستخدمه أصحاب المزارع والأطباء والتجّار يومياً.'],
      whatShippedBullets: ['إدارة كاملة للقطيع وسجل عمليات يومي', 'دليل أطباء، حجز مواعيد، وسجلات طبية', 'متجر للتاجر، منتجات، وسحب أرباح', 'حسابات عمّال فرعية بصلاحيات محدّدة', 'دخول OTP وGoogle وApple'],
      outcome: ['يدير المُربّي مزرعته كاملة من هاتفه، السجلات، الفريق، الأطباء، والسوق، مع تحديثات فورية تصل عبر الهواء.'],
      kpis: [
        { num: '9', plus: '+', lbl: 'وحدات أساسية', desc: 'قطيع، أعلاف، أدوية، سوق وأكثر.' },
        { num: '5', lbl: 'أنواع الحسابات', desc: 'مُربّي، طبيب، تاجر، عامل، إدارة.' },
        { num: '2', lbl: 'اللغات', desc: 'عربي وإنجليزي كامل مع RTL.' },
        { num: '3', lbl: 'خيارات الدخول', desc: 'OTP، Google، وApple.' },
      ],
      tickerItems: 'CASE STUDY · MARAH | إدارة مزارع · تطبيق جوال | الخليج · 2025 | FLUTTER · LARAVEL · REST',
    },
    'reparee': {
      title: 'Reparee',
      category: 'نظام تشغيل للورش · منصة إصلاح',
      summary: 'نظام تشغيل للورشة الحديثة. يدير Reparee دورة الإصلاح كاملة، الاستقبال، توزيع الفنيين، القطع، الفوترة والتحليلات، على خط زمني واحد قابل للتدقيق، وموثوق به في ورش بـ 14 دولة.',
      challenge: ['كانت ورش السيارات تعمل بعشر أدوات منفصلة، بطاقات عمل ورقية، جداول للقطع، وفوترة مستقلة. كان على Reparee أن يستبدلها جميعاً بمنصة واحدة تغطي دورة الإصلاح كاملة على خط زمني واحد قابل للتدقيق.'],
    },
    'sufra-pro': {
      category: 'نظام مطاعم · نقاط بيع',
      year: '2026',
      duration: '٢٠ أسبوعاً',
      summary: 'نظام سحابي متكامل لإدارة المطاعم على sufrapro.roomtk.com. نقطة بيع وكاشير (أونلاين وأوفلاين)، شاشة مطبخ، أكشاك طلب ذاتي، مخزون، توصيل، ولاء وتحليلات لحظية، متعدد المطاعم والفروع من لوحة واحدة.',
      challenge: ['كانت المطاعم تجمع الكاشير وشاشة المطبخ والمخزون والتوصيل من أدوات منفصلة، والسلاسل بلا رؤية موحّدة عبر الفروع. كان على سفرة برو أن يدير العملية كاملة، أونلاين وأوفلاين، من لوحة واحدة متعددة المستأجرين.'],
      architecture: ['منصة Laravel 12 بمعمارية وحدات وواجهة Livewire 3 + Alpine.js + Tailwind. متعددة المستأجرين عبر نطاق فرعي لكل مطعم، تدفق طلبات لحظي، وكاشير سطح مكتب يعمل أوفلاين ويزامن بأمان مع السحابة عند عودة الاتصال.'],
      architectureBullets: ['متعدد المستأجرين: نطاق فرعي لكل مطعم', 'طلبات لحظية، شاشة مطبخ، وتوجيه متعدد المطابخ', 'كاشير سطح مكتب يعمل أوفلاين مع مزامنة آمنة', 'وحدات إضافية، فعّل ما تحتاجه فقط'],
      whatShipped: ['نظام إنتاجي يثق به أكثر من 120 مطعماً في دمشق وحلب وحمص.'],
      whatShippedBullets: ['نقاط بيع، MultiPOS، أكشاك، ومنيو QR', 'شاشة مطبخ وتوجيه متعدد المطابخ', 'مخزون، موردون، وإعادة طلب تلقائية', 'توصيل، تطبيق سائق، وبرنامج ولاء', 'واتساب، SMS/OTP، ومدفوعات Stripe'],
      outcome: ['يدير صاحب المطعم مطعماً واحداً أو سلسلة كاملة من لوحة واحدة، من الكاشير إلى المطبخ إلى التوصيل، مع تحليلات لحظية ومساعد ذكاء أعمال.'],
      kpis: [
        { num: '120', plus: '+', lbl: 'مطاعم', desc: 'في دمشق وحلب وحمص.' },
        { num: 'أوفلاين', lbl: 'التوفّر', desc: 'كاشير سطح المكتب يعمل بلا إنترنت.' },
        { num: '12+', lbl: 'وحدات إضافية', desc: 'فندق، ذكاء اصطناعي، ولاء، Webhooks.' },
        { num: 'متعددة', lbl: 'الفروع', desc: 'أدِر سلسلة كاملة من لوحة واحدة.' },
      ],
      tickerItems: 'CASE STUDY · SUFRA PRO | نظام مطاعم · نقاط بيع | متعدد المستأجرين · 2026 | LARAVEL 12 · LIVEWIRE 3',
    },
    'we-publishing': {
      year: '2025 - 2026',
      duration: '12/2025 - 04/2026',
      role: 'مهندس Full-Stack أول',
      summary: 'تخصيص منصة SaaS تعليمية على Laravel 10 ببنية قاعدة بيانات لكل مستأجر، تخدم أربع فئات من المستخدمين، مع مكتبة كتب رقمية وبوابة طالب ودردشة فورية ولوحات تقارير وترجمة عربية كاملة.',
      challenge: ['المطلوب لم يكن مجرد موقع تعليمي، بل تخصيص عميق لمنصة SaaS مدرسية متعددة المستأجرين مع عزل بيانات حقيقي وتدفقات استخدام يومية.', 'كان لا بد من دعم المحتوى الرقمي والواجبات والاختبارات والدردشة الفورية مع تعريب كامل للواجهة.'],
      architecture: ['Laravel 10 ببنية database-per-tenant، مع Queue Jobs وWebSockets عبر Pusher وواجهة Bootstrap 4 + jQuery.'],
      architectureBullets: ['Database-per-tenant architecture', 'أربع فئات مستخدمين ببوابات منفصلة', 'مكتبة كتب رقمية PDF / Flash / Flipbook', 'تعريب كامل وتقوية أمنية على مبادئ OWASP'],
      whatShipped: ['منصة تعليمية SaaS مخصصة للإنتاج تشمل الطلاب والمعلمين والإدارة والمحتوى الرقمي والتقارير.'],
      whatShippedBullets: ['مكتبة رقمية مع licensing وتوزيع حسب المنهج', 'بوابة طالب مع واجبات واختبارات ودردشة فورية', 'لوحات تقارير تشغيلية', 'ترجمة عربية كاملة للمنتج'],
      outcome: ['منصة أكثر جاهزية للتشغيل اليومي داخل بيئات متعددة المستأجرين مع تجربة عربية كاملة ومحتوى رقمي منظم.'],
      kpis: [
        { num: '4', lbl: 'فئات مستخدمين', desc: 'Super Admin و School Admin و Teacher و Student.' },
        { num: '3', lbl: 'أنواع كتب', desc: 'PDF و Flash و Flipbook.' },
        { num: '1', plus: '00%', lbl: 'تعريب الواجهة', desc: 'المنتج مترجم بالكامل.' },
        { num: '1', lbl: 'بنية Multi-DB', desc: 'عزل قاعدة بيانات لكل مستأجر.' },
      ],
      tickerItems: 'CASE STUDY · WE PUBLISHING | EDUCATION SAAS · MULTI-TENANT | 2025 → 2026 | 4 USER TIERS · DIGITAL LIBRARY',
    },
    'ysl-robotics': {
      category: 'روبوتات · شركات',
      summary: 'موقع شركة تقنية على yslootahrobotics.com. عرض منتجات، نظرة على القدرات، كتالوج حلول الروبوتات، وتدفق التواصل.',
    },
  },
  details: { year: 'السنة', role: 'الدور', duration: 'المدة', category: 'الفئة' },
  defaults: {
    role: 'متكامل',
    duration: '٨ أسابيع',
    challenge: 'احتاج العميل منصة بمستوى الإنتاج تُبنى بسرعة دون التضحية بجودة الهندسة.',
    architecture: 'monolith معياري بحدود نطاق واضحة. Laravel في الخلفية، Flutter في الواجهة. CI/CD من اليوم الأول.',
    architectureBullets: ['تقسيم وحدات قائم على النطاق', 'Queue workers للمهام الثقيلة', 'تصميم API idempotent', 'قابل للمراقبة من اليوم الأول'],
    whatShipped: 'نظام إنتاجي كامل، يُستخدم يومياً، مع مراقبة ولوحة إدارة حقيقية.',
    whatShippedBullets: ['مصادقة + أدوار', 'تدفق الميزة الأساسية', 'لوحة إدارة', 'تحديثات لحظية', 'تقارير وتصدير'],
    outcome: 'المنصة حية، تنمو، ومستقرة. الأداء أقل بكثير من المستهدف. العمليات تستخدمها بدون مساعدتي.',
    kpiUptimeLbl: 'وقت التشغيل',
    kpiUptimeDesc: 'توفّر الإنتاج منذ الإطلاق.',
    kpiApiLbl: 'API بالميلي ثانية',
    kpiApiDesc: 'زمن الاستجابة P95 عبر كل النقاط.',
    kpiBugsLbl: 'أخطاء حرجة',
    kpiBugsDesc: 'مُبلَّغ عنها في الإنتاج خلال ستة أشهر.',
    kpiTrainLbl: 'أيام للتدريب',
    kpiTrainDesc: 'عضو فريق جديد أصبح منتجاً في خمسة.',
    galleryLabels: ['لوحة', 'جوال', 'تقارير', 'إدارة', 'أدوار', 'سجل تدقيق'],
  },
  ucofy: {
    role: 'قائد تقني',
    duration: '١٤ شهراً · مستمر',
    summary: 'خمسة تطبيقات متكاملة تشغّل دورة حياة جمع زيت الطهي المستعمل بالكامل في الإمارات، من مراقبة الخزانات بـ IoT إلى توزيع السائقين، التقارير التنظيمية، والمحاسبة في نهاية الأنبوب.',
    challenge: [
      'جمع زيت الطهي المستعمل في الإمارات قطاع منظَّم. كل قطرة يجب أن تكون قابلة للتتبع من المطعم إلى المصفاة، مع إثبات للجهة الفيدرالية.',
      'العملية القديمة: سجلات ورقية، صور واتساب، ملف Excel يحدّثه أحدهم أسبوعياً. بيانات مفقودة. عمليات استلام متنازع عليها. ألم تدقيق.',
    ],
    architecture: ['backend معياري بـ Laravel يخدم خمسة تطبيقات Flutter (إدارة ويب، سائق جوال، مطعم جوال، مشرف تابلت، لوحة الجهة التنظيمية) بالإضافة إلى طبقة استقبال MQTT لحساسات الخزانات.'],
    architectureBullets: [
      'سجل جمع مدفوع بالأحداث، كل تغيير حالة قابل للتدقيق',
      'خط MQTT ← queue worker يستقبل ٥٨ ألف حدث IoT/يوم',
      'واجهة حسب الدور: السائقون يرون المهام، المشرفون يرون الأساطيل، الجهة التنظيمية ترى الشبكة كاملة',
      'تطبيق سائق يعمل دون اتصال مع مزامنة بحل التعارضات',
    ],
    whatShipped: ['خمسة تطبيقات إنتاجية يستخدمها السائقون والمطاعم والمشرفون والجهة التنظيمية يومياً عبر الإمارات.'],
    whatShippedBullets: [
      'توزيع السائقين + تحسين المسارات',
      'مراقبة مستوى الخزان IoT (لحظي)',
      'بوابة خدمة ذاتية للمطاعم',
      'لوحة تدقيق للجهة التنظيمية مع تصدير',
      'متعدد اللغات (عربي / إنجليزي) عبر كل الواجهات',
    ],
    outcome: ['+١,٢٠٠ مستخدم نشط، ٥٨ ألف حدث/يوم، وتدقيق امتثال نظيف. توقّف المدير المالي عن مطاردة تقارير Excel الأسبوعية.'],
    kpiAppsLbl: 'تطبيقات في الإنتاج',
    kpiAppsDesc: 'سائق، مطعم، مشرف، إدارة، جهة تنظيمية.',
    kpiUsersLbl: 'مستخدمون نشطون يومياً',
    kpiUsersDesc: 'عبر التطبيقات الخمسة في الميدان.',
    kpiEventsLbl: 'أحداث IoT / يوم',
    kpiEventsDesc: 'رسائل MQTT تُستقبل وتُصف وتُخزَّن.',
    kpiUptimeLbl: 'وقت التشغيل',
    kpiUptimeDesc: 'منذ أول نشر إنتاجي.',
  },
}

const locales = { en, ar } as const
type SupportedLocale = keyof typeof locales

function getStrings(locale: string): LocaleStrings {
  return locales[(locale as SupportedLocale) in locales ? (locale as SupportedLocale) : 'en']
}

type ListingMeta = { slug: string; shortTitle?: string; tone: Tone; tags: string[]; filterTags: string[]; title: string; external?: string; image?: string }

// Tone & filter tags don't change per locale. Order mirrors the live Work page.
const appsAndSaaSMeta: ListingMeta[] = [
  { slug: 'gonsure', title: 'Gonsure Lifecycle CRM', tone: 'tone-accent', tags: ['Laravel 11', 'Livewire 4', 'PostgreSQL', 'Azure DevOps'], filterTags: ['apps', 'enterprise'], image: '/assets/projects/gonsure/card.webp' },
  { slug: 'damin', title: 'Damin Insurance CRM', tone: 'tone-blue', tags: ['Laravel 11', 'Livewire 4', 'JSONB', 'Reporting'], filterTags: ['apps', 'enterprise'], image: '/assets/projects/damin/card.webp' },
  { slug: 'we-publishing', shortTitle: 'WE', title: 'We Publishing SaaS', tone: 'tone-lime', tags: ['Laravel 10', 'Multi-tenant', 'Pusher', 'MySQL'], filterTags: ['apps', 'enterprise'] },
  { slug: 'leadsbox', title: 'Leadsbox AI CRM', tone: 'tone-accent', tags: ['Laravel', 'Livewire', 'AI Assistant', 'Multi-channel'], filterTags: ['apps', 'enterprise'], image: '/assets/projects/leadsbox/card.webp' },
  { slug: 'reparee', title: 'Reparee Garage OS', tone: 'tone-paper', tags: ['Laravel', 'Flutter', 'MySQL', 'Real-time'], filterTags: ['apps', 'enterprise'], image: '/assets/projects/reparee/card.webp' },
  { slug: 'ysl-robotics', shortTitle: 'Robotics', title: 'YSL Robotics', tone: 'tone-blue', tags: ['Laravel', 'React', 'Tailwind', 'CMS'], filterTags: ['websites', 'enterprise'], image: '/assets/projects/ysl-robotics/card.webp' },
  { slug: 'marah', title: 'Marah', tone: 'tone-lime', tags: ['Flutter', 'Laravel', 'REST API', 'OneSignal'], filterTags: ['apps', 'enterprise'], image: '/assets/projects/marah/card.webp' },
  { slug: 'sufra-pro', title: 'Sufra Pro', tone: 'tone-paper', tags: ['Laravel 12', 'Livewire 3', 'Alpine.js', 'MySQL'], filterTags: ['apps', 'enterprise'], image: '/assets/projects/sufra-pro/card.webp' },
  { slug: 'ucofy', shortTitle: 'UCOFY', title: 'Lootah UCOFY', tone: 'tone-accent', tags: ['Laravel', 'Flutter', 'IoT', 'MySQL'], filterTags: ['apps', 'enterprise'], image: '/assets/projects/ucofy/card.webp' },
  { slug: 'yjoz', shortTitle: 'YJOZ', title: 'Yjoz', tone: 'tone-lime', tags: ['Flutter', 'Laravel API', 'Firebase', 'Payments'], filterTags: ['apps', 'ecommerce'], image: '/assets/projects/yjoz/card.webp' },
  { slug: 'lootah-islamic', title: 'Lootah Islamic', tone: 'tone-blue', tags: ['Laravel', 'Flutter', 'REST API', 'MySQL'], filterTags: ['apps', 'ecommerce'], image: '/assets/projects/lootah-islamic/card.webp' },
  { slug: 'dirim', title: 'Dirim', tone: 'tone-accent', tags: ['Laravel', 'Flutter', 'WebSockets', 'MySQL'], filterTags: ['apps', 'ecommerce'], image: '/assets/projects/dirim/card.webp' },
  { slug: 'lootah-biofuels', shortTitle: 'Biofuels', title: 'Lootah Biofuels', tone: 'tone-lime', tags: ['Laravel', 'Flutter', 'WordPress', 'MySQL'], filterTags: ['apps', 'enterprise'], image: '/assets/projects/lootah-biofuels/card.webp' },
  { slug: 'stockart', title: 'Stockart', tone: 'tone-paper', tags: ['Laravel', 'Flutter', 'Stripe', 'MySQL'], filterTags: ['apps', 'ecommerce'], image: '/assets/projects/stockart/card.webp' },
  { slug: 'carbonproof', shortTitle: 'CPT', title: 'CarbonProof Token', tone: 'tone-blue', tags: ['Laravel', 'Blockchain', 'Flutter', 'REST API'], filterTags: ['apps', 'enterprise'], image: '/assets/projects/carbonproof/card.webp' },
  { slug: 'khadoom', title: 'Khadoom', tone: 'tone-accent', tags: ['Laravel', 'Flutter', 'Push Notifications', 'MySQL'], filterTags: ['apps'], image: '/assets/projects/khadoom/card.webp' },
  { slug: 'luxam', title: 'Luxam', tone: 'tone-lime', tags: ['Laravel', 'Flutter', 'Payment Gateway', 'Firebase'], filterTags: ['apps', 'ecommerce'], image: '/assets/projects/luxam/card.webp' },
  { slug: 'lootah-shop', title: 'Lootah Shop', tone: 'tone-accent', tags: ['Laravel', 'Flutter', 'Admin Dashboard', 'MySQL'], filterTags: ['apps', 'ecommerce'], image: '/assets/projects/lootah-shop/card.webp' },
  { slug: 'lootah-ecommerce', shortTitle: 'Lootah E-com', title: 'Lootah E-commerce', tone: 'tone-blue', tags: ['Laravel', 'Flutter', 'REST API', 'MySQL'], filterTags: ['apps', 'ecommerce'] },
  { slug: 'offer123', title: 'Offer 123', tone: 'tone-lime', tags: ['Laravel', 'Flutter', 'Push Notifications', 'MySQL'], filterTags: ['apps', 'ecommerce'], image: '/assets/projects/offer123/card.webp' },
]

const websitesMeta: ListingMeta[] = [
  { slug: 'yslinvestments', shortTitle: 'YSL', title: 'YSL Investments', tone: 'tone-paper', tags: ['Laravel', 'Multi-tenant', 'CMS'], filterTags: ['websites', 'enterprise'], image: '/assets/projects/yslinvestments/card.webp' },
  { slug: 'zmkauto', shortTitle: 'ZMK', title: 'ZMK Auto', tone: '', tags: ['Laravel', 'Vue.js', 'Reporting'], filterTags: ['websites', 'enterprise'], image: '/assets/projects/zmkauto/card.webp' },
  { slug: 'mindtrax', shortTitle: 'MindTrax', title: 'MindTrax AI', tone: 'tone-accent', tags: ['Laravel', 'React', 'AI Integration'], filterTags: ['websites', 'enterprise'], external: 'https://mindtraxai.com' },
  { slug: 'procurehub', title: 'Procurehub', tone: 'tone-lime', tags: ['Laravel', 'Vue.js', 'B2B'], filterTags: ['websites', 'enterprise'], external: 'https://procurehub.ae', image: '/assets/projects/procurehub/card.webp' },
  { slug: 'nottingham-mep', shortTitle: 'Nottingham', title: 'Nottingham MEP', tone: 'tone-lime', tags: ['WordPress', 'Custom Theme', 'SEO'], filterTags: ['websites', 'enterprise'], external: 'https://nottingham-mep.com', image: '/assets/projects/nottingham-mep/card.webp' },
]

// Case studies that have a project page but no card on the Work page
const unlistedMeta: ListingMeta[] = [
  { slug: 'dirim-mall', shortTitle: 'Dirim', title: 'Dirim Mall', tone: 'tone-blue', tags: ['Laravel', 'Multi-vendor', 'Payment'], filterTags: ['websites', 'ecommerce'], external: 'https://dirim-mall.com' },
]

// Locale-independent case study settings: live link, stack, cover tone (when it differs from the card) and next case study
const caseMeta: Record<string, { liveUrl?: string; techStack?: string[]; coverTone?: Tone; next: string; nextTitle?: string }> = {
  'carbonproof': { next: 'khadoom' },
  'damin': { liveUrl: 'https://daminbroker.com', techStack: ['Laravel 11', 'PHP 8.3', 'Livewire 4', 'Alpine.js', 'PostgreSQL 15', 'Docker', 'Azure DevOps', 'Spatie Permission'], next: 'we-publishing' },
  'dirim': { next: 'lootah-biofuels' },
  'dirim-mall': { next: 'ysl-robotics' },
  'gonsure': { liveUrl: 'https://gonsure.com', techStack: ['Laravel 11', 'PHP 8.3', 'Livewire 4', 'PostgreSQL', 'Spatie Permission', 'Spatie Laravel Data', 'Docker', 'Azure DevOps'], next: 'damin' },
  'khadoom': { next: 'luxam' },
  'leadsbox': { techStack: ['Laravel 11', 'Livewire 3', 'PHP 8.3', 'MySQL 8', 'Redis', 'Voice AI', 'WhatsApp API', 'Meta · Google Ads'], coverTone: 'tone-paper', next: 'reparee' },
  'lootah-biofuels': { next: 'stockart' },
  'lootah-ecommerce': { next: 'offer123' },
  'lootah-islamic': { next: 'dirim' },
  'lootah-shop': { next: 'lootah-ecommerce' },
  'luxam': { next: 'lootah-shop' },
  'marah': { techStack: ['Flutter', 'Dart', 'Bloc/Cubit', 'Laravel', 'Sanctum', 'OneSignal', 'Firebase', 'Shorebird'], coverTone: 'tone-paper', next: 'gonsure' },
  'mindtrax': { next: 'procurehub' },
  'nottingham-mep': { next: 'reparee', nextTitle: 'Reparee' },
  'offer123': { next: 'yslinvestments' },
  'procurehub': { next: 'dirim-mall' },
  'reparee': { next: 'gonsure' },
  'stockart': { next: 'carbonproof' },
  'sufra-pro': { techStack: ['Laravel 12', 'Livewire 3', 'Alpine.js', 'Tailwind CSS', 'MySQL', 'PHP 8.3', 'Modular', 'Stripe'], next: 'gonsure' },
  'ucofy': { next: 'gonsure' },
  'we-publishing': { techStack: ['Laravel 10', 'PHP 8.3', 'MySQL', 'Bootstrap 4', 'jQuery', 'Pusher', 'DOMPDF', 'Maatwebsite Excel'], next: 'ucofy' },
  'yjoz': { next: 'lootah-islamic' },
  'ysl-robotics': { coverTone: 'tone-accent', next: 'nottingham-mep' },
  'yslinvestments': { next: 'zmkauto' },
  'zmkauto': { next: 'mindtrax' },
}

// Projects with screenshots in /assets/projects/<slug>/ (card.webp, cover.webp, g1..gN.webp): slug -> N
const projectMedia: Record<string, number> = {
  'carbonproof': 6,
  'damin': 3,
  'dirim': 6,
  'dirim-mall': 3,
  'gonsure': 3,
  'khadoom': 6,
  'leadsbox': 6,
  'lootah-biofuels': 3,
  'lootah-islamic': 3,
  'lootah-shop': 3,
  'luxam': 3,
  'marah': 6,
  'nottingham-mep': 3,
  'offer123': 6,
  'procurehub': 3,
  'reparee': 3,
  'stockart': 6,
  'sufra-pro': 3,
  'ucofy': 6,
  'yjoz': 3,
  'ysl-robotics': 3,
  'yslinvestments': 3,
  'zmkauto': 0,
}

function toListing(m: ListingMeta, strings: Record<string, ListingStrings>): ProjectListing {
  const { title, tags, ...rest } = strings[m.slug] || { category: '', description: '', badge: '' }
  return { ...m, ...rest, title: title || m.title, tags: tags || m.tags }
}

// ------------------------------------------------------------------
// Editable overlay (content/projects.json): order, hidden cards and
// per-language field edits, written by the radar dashboard / MCP tools.
// ------------------------------------------------------------------
interface ProjectsOverlay {
  order: { featured: string[]; websites: string[] }
  hidden: string[]
  overrides: Record<string, Record<string, Record<string, unknown>>>
}
const overlay = projectsOverlay as unknown as ProjectsOverlay

function overridesFor(locale: string, slug: string): Record<string, unknown> {
  return overlay.overrides?.[locale === 'ar' ? 'ar' : 'en']?.[slug] || {}
}

/** Sort by the overlay order (unknown slugs keep their place after the ordered ones) and drop hidden cards. */
function arrange<T extends { slug: string }>(items: T[], order: string[] = []): T[] {
  const rank = (slug: string) => {
    const i = order.indexOf(slug)
    return i === -1 ? order.length : i
  }
  return items
    .filter(x => !overlay.hidden?.includes(x.slug))
    .map((x, i) => ({ x, i }))
    .sort((a, b) => rank(a.x.slug) - rank(b.x.slug) || a.i - b.i)
    .map(({ x }) => x)
}

function withOverrides<T extends { slug: string }>(item: T, locale: string): T {
  return { ...item, ...overridesFor(locale, item.slug) } as T
}

export function getAppsAndSaaS(locale: string): ProjectListing[] {
  const s = getStrings(locale)
  return arrange(appsAndSaaSMeta.map(m => withOverrides(toListing(m, s.appsAndSaaS), locale)), overlay.order?.featured)
}

export function getWebsites(locale: string): ProjectListing[] {
  const s = getStrings(locale)
  return arrange(websitesMeta.map(m => withOverrides(toListing(m, s.websites), locale)), overlay.order?.websites)
}

/** Sites on the Work page. Entries with `image` render as screenshot tiles, the rest as chips. */
export const websiteChips: { url: string; label: string; image?: string }[] = [
  { url: 'https://lapisproperties.com', label: 'lapisproperties.com', image: '/assets/websites/lapisproperties-com.webp' },
  { url: 'https://dazproperties.ae', label: 'dazproperties.ae', image: '/assets/websites/dazproperties-ae.webp' },
  { url: 'https://serdar.ae', label: 'serdar.ae', image: '/assets/websites/serdar-ae.webp' },
  { url: 'https://zooma.ae', label: 'zooma.ae', image: '/assets/websites/zooma-ae.webp' },
  { url: 'https://1188estate.ae', label: '1188estate.ae', image: '/assets/websites/1188estate-ae.webp' },
  { url: 'https://savosrealty.com', label: 'savosrealty.com', image: '/assets/websites/savosrealty-com.webp' },
  { url: 'https://vre.ae', label: 'vre.ae', image: '/assets/websites/vre-ae.webp' },
  { url: 'https://oneportfolio.ae', label: 'oneportfolio.ae', image: '/assets/websites/oneportfolio-ae.webp' },
  { url: 'https://alrafaheiarentacar.com', label: 'alrafaheiarentacar.com', image: '/assets/websites/alrafaheiarentacar-com.webp' },
  { url: 'https://nr-rentacar.com', label: 'nr-rentacar.com', image: '/assets/websites/nr-rentacar-com.webp' },
  { url: 'https://locksbyloulou.com', label: 'locksbyloulou.com', image: '/assets/websites/locksbyloulou-com.webp' },
  { url: 'https://aldosani.com', label: 'aldosani.com', image: '/assets/websites/aldosani-com.webp' },
  { url: 'https://integratedbiofuels.com', label: 'integratedbiofuels.com', image: '/assets/websites/integratedbiofuels-com.webp' },
  { url: 'https://mentors.yjoz.com', label: 'mentors.yjoz.com', image: '/assets/websites/mentors-yjoz-com.webp' },
  { url: 'https://moradiinvestment.com', label: 'moradiinvestment.com', image: '/assets/websites/moradiinvestment-com.webp' },
  { url: 'https://nagylawfirm.ae', label: 'nagylawfirm.ae', image: '/assets/websites/nagylawfirm-ae.webp' },
  { url: 'https://nmlawfirmae.com', label: 'nmlawfirmae.com', image: '/assets/websites/nmlawfirmae-com.webp' },
  { url: 'https://bricksexecutivesearch.com', label: 'bricksexecutivesearch.com', image: '/assets/websites/bricksexecutivesearch-com.webp' },
  { url: 'https://sustainable-biofuel.com', label: 'sustainable-biofuel.com', image: '/assets/websites/sustainable-biofuel-com.webp' },
  { url: 'https://yousufbinsaeedlootah.com', label: 'yousufbinsaeedlootah.com', image: '/assets/websites/yousufbinsaeedlootah-com.webp' },
  { url: 'https://dmjecospace.com', label: 'dmjecospace.com', image: '/assets/websites/dmjecospace-com.webp' },
  { url: 'https://newline.ae/ARMANI/', label: 'newline.ae/ARMANI', image: '/assets/websites/newline-ae-armani.webp' },
  { url: 'https://newline.ae/villa/', label: 'newline.ae/villa', image: '/assets/websites/newline-ae-villa.webp' },
  { url: 'https://newline.ae/villa-register/', label: 'newline.ae/villa-register', image: '/assets/websites/newline-ae-villa-register.webp' },
  { url: 'https://expert-team.ae', label: 'expert-team.ae', image: '/assets/websites/expert-team-ae.webp' },
  { url: 'https://gsldecor.ae', label: 'gsldecor.ae', image: '/assets/websites/gsldecor-ae.webp' },
  { url: 'https://jsrgroup.newline.ae', label: 'jsrgroup.newline.ae', image: '/assets/websites/jsrgroup-newline-ae.webp' },
  { url: 'https://quantumlinkglobal.com', label: 'quantumlinkglobal.com', image: '/assets/websites/quantumlinkglobal-com.webp' },
  { url: 'https://musicboxdubai.com', label: 'musicboxdubai.com', image: '/assets/websites/musicboxdubai-com.webp' },
  { url: 'https://soulight.me', label: 'soulight.me', image: '/assets/websites/soulight-me.webp' },
  { url: 'https://impact-tc.com', label: 'impact-tc.com', image: '/assets/websites/impact-tc-com.webp' },
  { url: 'https://ter.hdtc-ksa.com', label: 'ter.hdtc-ksa.com', image: '/assets/websites/ter-hdtc-ksa-com.webp' },
  { url: 'https://pmt.hdtc-ksa.com', label: 'pmt.hdtc-ksa.com', image: '/assets/websites/pmt-hdtc-ksa-com.webp' },
  { url: 'https://test.hdtc-sy.com', label: 'test.hdtc-sy.com', image: '/assets/websites/test-hdtc-sy-com.webp' },
  { url: 'https://chefcon.net', label: 'chefcon.net', image: '/assets/websites/chefcon-net.webp' },
  { url: 'https://tanoorexpress.com', label: 'tanoorexpress.com', image: '/assets/websites/tanoorexpress-com.webp' },
  { url: 'https://menu.tanoorexpress.com', label: 'menu.tanoorexpress.com', image: '/assets/websites/menu-tanoorexpress-com.webp' },
  { url: 'https://ecommerce.prove-technology.com', label: 'ecommerce.prove-technology.com', image: '/assets/websites/ecommerce-prove-technology-com.webp' },
  { url: 'https://impact.prove-media.com', label: 'impact.prove-media.com', image: '/assets/websites/impact-prove-media-com.webp' },
  { url: 'https://digitalmedia.prove-technology.com', label: 'digitalmedia.prove-technology.com', image: '/assets/websites/digitalmedia-prove-technology-com.webp' },
  { url: 'https://marketing.prove-technology.com', label: 'marketing.prove-technology.com', image: '/assets/websites/marketing-prove-technology-com.webp' },
  { url: 'https://ads.prove-media.com', label: 'ads.prove-media.com', image: '/assets/websites/ads-prove-media-com.webp' },
  { url: 'https://sales.prove-group.com', label: 'sales.prove-group.com', image: '/assets/websites/sales-prove-group-com.webp' },
  { url: 'https://task.prove-group.com', label: 'task.prove-group.com', image: '/assets/websites/task-prove-group-com.webp' },
  { url: 'https://website.prove.ae', label: 'website.prove.ae', image: '/assets/websites/website-prove-ae.webp' },
  { url: 'https://clinic.prove.ae', label: 'clinic.prove.ae', image: '/assets/websites/clinic-prove-ae.webp' },
  { url: 'http://ecommerce.prove.ae', label: 'ecommerce.prove.ae', image: '/assets/websites/ecommerce-prove-ae.webp' },
  { url: 'https://media.prove.ae', label: 'media.prove.ae', image: '/assets/websites/media-prove-ae.webp' },
  { url: 'https://ksa.prove-media.com', label: 'ksa.prove-media.com', image: '/assets/websites/ksa-prove-media-com.webp' },
  { url: 'http://realstate.prove.ae', label: 'realstate.prove.ae', image: '/assets/websites/realstate-prove-ae.webp' },
  { url: 'http://services.prove.ae', label: 'services.prove.ae', image: '/assets/websites/services-prove-ae.webp' },
  { url: 'http://tc.prove.ae', label: 'tc.prove.ae', image: '/assets/websites/tc-prove-ae.webp' },
  { url: 'http://beauty.prove.ae', label: 'beauty.prove.ae', image: '/assets/websites/beauty-prove-ae.webp' },
  { url: 'https://amaco.yslootahtech.com', label: 'amaco.yslootahtech.com', image: '/assets/websites/amaco-yslootahtech-com.webp' },
  { url: 'https://aroosdamascus.ae', label: 'aroosdamascus.ae', image: '/assets/websites/aroosdamascus-ae.webp' },
  { url: 'https://chatforcash.yslootahtech.com', label: 'chatforcash.yslootahtech.com', image: '/assets/websites/chatforcash-yslootahtech-com.webp' },
  { url: 'https://demos.yslootahtech.com', label: 'demos.yslootahtech.com', image: '/assets/websites/demos-yslootahtech-com.webp' },
  { url: 'https://dubailiga.ae', label: 'dubailiga.ae', image: '/assets/websites/dubailiga-ae.webp' },
  { url: 'https://marah-app.com', label: 'marah-app.com', image: '/assets/websites/marah-app-com.webp' },
  { url: 'https://marketplace-demo.yslootahtech.com', label: 'marketplace-demo.yslootahtech.com', image: '/assets/websites/marketplace-demo-yslootahtech-com.webp' },
  { url: 'https://openhorizensae.ae', label: 'openhorizensae.ae', image: '/assets/websites/openhorizensae-ae.webp' },
  { url: 'https://sanad.yslootahtech.com', label: 'sanad.yslootahtech.com', image: '/assets/websites/sanad-yslootahtech-com.webp' },
  { url: 'https://sanjeevunclejiofdubai.com', label: 'sanjeevunclejiofdubai.com', image: '/assets/websites/sanjeevunclejiofdubai-com.webp' },
  { url: 'https://sbif.ae', label: 'sbif.ae', image: '/assets/websites/sbif-ae.webp' },
  { url: 'https://yousufyouthprize.com', label: 'yousufyouthprize.com', image: '/assets/websites/yousufyouthprize-com.webp' },
  { url: 'https://yslootahenergies.com', label: 'yslootahenergies.com', image: '/assets/websites/yslootahenergies-com.webp' },
  { url: 'https://yslootahgroup.com', label: 'yslootahgroup.com', image: '/assets/websites/yslootahgroup-com.webp' },
  { url: 'https://yslootahinvest.com', label: 'yslootahinvest.com', image: '/assets/websites/yslootahinvest-com.webp' },
  { url: 'https://yslootahtech.com', label: 'yslootahtech.com', image: '/assets/websites/yslootahtech-com.webp' },
  { url: 'https://hasselalbadiah.com', label: 'hasselalbadiah.com', image: '/assets/websites/hasselalbadiah-com.webp' },
  { url: 'https://roomtk.com', label: 'roomtk.com', image: '/assets/websites/roomtk-com.webp' },
  { url: 'https://jennifer.roomtk.com', label: 'jennifer.roomtk.com', image: '/assets/websites/jennifer-roomtk-com.webp' },
  { url: 'https://newline.ae', label: 'newline.ae', image: '/assets/websites/newline-ae.webp' },
  { url: 'https://naheralrabwah.com', label: 'naheralrabwah.com', image: '/assets/websites/naheralrabwah-com.webp' },
  { url: 'https://www.greenlandsintl.com', label: 'greenlandsintl.com' },
  { url: 'https://jsrgroup.ae', label: 'jsrgroup.ae' },
  { url: 'https://alo-mall.com', label: 'alo-mall.com' },
  { url: 'https://chongqingnoodlehouse.ae', label: 'chongqingnoodlehouse.ae' },
  { url: 'https://ez-estore.com', label: 'ez-estore.com' },
  { url: 'https://cpt-token.com', label: 'cpt-token.com' },
  { url: 'https://shop.yslootahtech.com', label: 'shop.yslootahtech.com' },
  { url: 'https://whitelotusuae.com', label: 'whitelotusuae.com' },
  { url: 'https://dx9000.com', label: 'dx9000.com' },
  { url: 'https://newline.ae/palm-jumeirah/', label: 'newline.ae/palm-jumeirah' },
  { url: 'https://newline.ae/palm/', label: 'newline.ae/palm' },
  { url: 'https://newline.ae/zx/', label: 'newline.ae/zx' },
  { url: 'https://frabicdynamic.com', label: 'frabicdynamic.com' },
  { url: 'https://leadgeneration.ae', label: 'leadgeneration.ae' },
  { url: 'https://microline.ae', label: 'microline.ae' },
  { url: 'https://wazdecoration.ae', label: 'wazdecoration.ae' },
  { url: 'https://nojoomaldaleel.com', label: 'nojoomaldaleel.com' },
  { url: 'https://eslamelgendy.com', label: 'eslamelgendy.com' },
  { url: 'https://mdlaw.sa', label: 'mdlaw.sa' },
  { url: 'https://prove.ae', label: 'prove.ae' },
  { url: 'https://ter.hdtc-academy.com', label: 'ter.hdtc-academy.com' },
  { url: 'https://feedback.prove-media.com', label: 'feedback.prove-media.com' },
  { url: 'https://goldenstarluster.com', label: 'goldenstarluster.com' },
  { url: 'http://resturant.prove.ae', label: 'resturant.prove.ae' },
  { url: 'http://apps.prove.ae', label: 'apps.prove.ae' },
  { url: 'https://feedback.prove.ae', label: 'feedback.prove.ae' },
  { url: 'https://laravel-dubai.com', label: 'laravel-dubai.com' },
  { url: 'https://web-development.ae', label: 'web-development.ae' },
  { url: 'https://wordpress-dubai.com', label: 'wordpress-dubai.com' },
  { url: 'https://njoomaldaleel.com', label: 'njoomaldaleel.com' },
]

export function getProjectDetails(locale: string): Record<string, ProjectDetail> {
  const s = getStrings(locale)
  // Unfiltered: hidden cards keep their case-study pages.
  const apps = appsAndSaaSMeta.map(m => withOverrides(toListing(m, s.appsAndSaaS), locale))
  const sites = websitesMeta.map(m => withOverrides(toListing(m, s.websites), locale))
  const unlisted = unlistedMeta.map(m => toListing(m, s.websites))
  const all = [...apps, ...sites, ...unlisted]

  const baseDetails = (slug: string, override: Partial<ProjectDetail> = {}): ProjectDetail => {
    const listing = all.find(x => x.slug === slug)!
    const cs = s.caseStudies[slug] || {}
    const meta = caseMeta[slug]
    const nextListing = all.find(x => x.slug === meta.next)!
    const title = override.title || cs.title || listing.title
    const category = override.category || cs.category || listing.category
    const year = override.year || cs.year || '2024'
    const role = override.role || cs.role || s.defaults.role
    const duration = override.duration || cs.duration || s.defaults.duration
    const shots = projectMedia[slug]
    const hasMedia = shots !== undefined

    return {
      ...listing,
      title,
      category,
      tone: meta.coverTone ?? listing.tone,
      year,
      duration,
      role,
      summary: override.summary || cs.summary || listing.description,
      liveUrl: override.liveUrl || meta.liveUrl,
      cover: hasMedia ? `/assets/projects/${slug}/cover.webp` : undefined,
      coverInitial: override.coverInitial || listing.shortTitle || listing.title.slice(0, 4).toUpperCase(),
      details: override.details || [
        { lbl: s.details.year, val: year },
        { lbl: s.details.role, val: role },
        { lbl: s.details.duration, val: duration },
        { lbl: s.details.category, val: category },
      ],
      narrative: override.narrative || {
        challenge: cs.challenge || [s.defaults.challenge],
        architecture: cs.architecture || [s.defaults.architecture],
        architectureBullets: cs.architectureBullets || s.defaults.architectureBullets,
        whatShipped: cs.whatShipped || [s.defaults.whatShipped],
        whatShippedBullets: cs.whatShippedBullets || s.defaults.whatShippedBullets,
        outcome: cs.outcome || [s.defaults.outcome],
      },
      kpis: override.kpis || cs.kpis || [
        { num: '99.9', plus: '%', lbl: s.defaults.kpiUptimeLbl, desc: s.defaults.kpiUptimeDesc },
        { num: '< 300', lbl: s.defaults.kpiApiLbl, desc: s.defaults.kpiApiDesc },
        { num: '0', lbl: s.defaults.kpiBugsLbl, desc: s.defaults.kpiBugsDesc },
        { num: '5', lbl: s.defaults.kpiTrainLbl, desc: s.defaults.kpiTrainDesc },
      ],
      techStack: override.techStack || meta.techStack || ['Laravel 11', 'PHP 8.3', 'MySQL 8', 'Redis', 'Flutter', 'Docker', 'Nginx', 'GitHub Actions'],
      gallery: override.gallery || (shots
        ? Array.from({ length: shots }, (_, i) => ({ tone: '' as Tone, label: '', image: `/assets/projects/${slug}/g${i + 1}.webp` }))
        : s.defaults.galleryLabels.map((label, i) => {
          const tones: Tone[] = ['tone-accent', 'tone-ink', 'tone-lime', '', 'tone-blue', '']
          return { tone: tones[i] || '', label }
        })),
      next: override.next || { slug: nextListing.slug, title: meta.nextTitle || nextListing.title },
      tickerItems: override.tickerItems || cs.tickerItems || `CASE STUDY · ${title.toUpperCase()} | ${category.toUpperCase()} | DUBAI · ${year} | LARAVEL · FLUTTER · MYSQL`,
    }
  }

  const details: Record<string, ProjectDetail> = Object.fromEntries(
    all.map(p => [p.slug, baseDetails(p.slug)])
  )

  // Customize select projects
  details['ucofy'] = baseDetails('ucofy', {
    year: '2023 - present',
    duration: s.ucofy.duration,
    role: s.ucofy.role,
    liveUrl: 'https://ucofy.ae',
    summary: s.ucofy.summary,
    narrative: {
      challenge: s.ucofy.challenge,
      architecture: s.ucofy.architecture,
      architectureBullets: s.ucofy.architectureBullets,
      whatShipped: s.ucofy.whatShipped,
      whatShippedBullets: s.ucofy.whatShippedBullets,
      outcome: s.ucofy.outcome,
    },
    kpis: [
      { num: '5', lbl: s.ucofy.kpiAppsLbl, desc: s.ucofy.kpiAppsDesc },
      { num: '1.2', plus: 'k', lbl: s.ucofy.kpiUsersLbl, desc: s.ucofy.kpiUsersDesc },
      { num: '58', plus: 'k', lbl: s.ucofy.kpiEventsLbl, desc: s.ucofy.kpiEventsDesc },
      { num: '99.9', plus: '%', lbl: s.ucofy.kpiUptimeLbl, desc: s.ucofy.kpiUptimeDesc },
    ],
    techStack: ['Laravel 11', 'PHP 8.3', 'MySQL 8', 'Redis', 'Mosquitto MQTT', 'Flutter', 'Riverpod', 'Docker', 'Nginx', 'GitHub Actions'],
    tickerItems: 'CASE STUDY · UCOFY | IOT · SAAS · MULTI-ROLE | UAE · 2023 → PRESENT | 5 APPS · 1.2K USERS · 58K EVENTS/DAY',
  })

  details['yjoz'] = baseDetails('yjoz', {
    year: '2022 - 2024',
    duration: locale === 'ar' ? '١٨ شهراً' : '18 months',
    role: locale === 'ar' ? 'قائد تقني · مهندس Backend' : 'Tech Lead · Backend Architect',
    liveUrl: 'https://yjoz.com',
  })

  // Dashboard edits apply to case-study pages too.
  for (const slug of Object.keys(details)) details[slug] = withOverrides(details[slug], locale)

  return details
}

/**
 * Search snippets for case studies whose on-page summary runs past 160 characters.
 * The visible summary stays as written; only <meta name="description"> uses these.
 */
const META_DESCRIPTIONS: Record<'en' | 'ar', Record<string, string>> = {
  en: {
    'procurehub': 'B2B procurement platform at procurehub.ae: vendor management, an RFQ flow, purchase order tracking and an admin dashboard, built with Laravel and Vue.js.',
    'damin': 'Lead-management CRM with a Contact → Lead → Opportunity → Issue pipeline, a central Stage Engine, JSONB custom fields and a bilingual UI.',
    'gonsure': 'Insurance lifecycle CRM ingesting GTM DataLayer events via HMAC-verified webhooks, tracking customers in real time across 6 stages and 30 substages.',
    'leadsbox': 'AI sales CRM at leadsbox.ae: one inbox for Meta, Google and TikTok leads, auto-assigned in 1.2 seconds, with voice-logged calls and enforced follow-ups.',
    'marah': 'Farm and livestock app connecting breeders, vets and traders: herd management, an in-app marketplace, vet booking and full Arabic/English support.',
    'reparee': 'The operating system for the modern garage: intake, technician dispatch, parts, billing and insights on one auditable timeline, used in 14 countries.',
    'sufra-pro': 'All-in-one restaurant SaaS: online and offline POS, kitchen display, self-order kiosks, inventory, delivery and loyalty for many branches in one dashboard.',
    'we-publishing': 'Customized Laravel 10 education SaaS with database-per-tenant architecture, digital books, a student portal, real-time chat and full Arabic localization.',
    'ucofy': 'Five integrated apps running the UAE\'s used cooking oil collection lifecycle, from IoT tank monitoring to driver dispatch and regulatory reporting.',
    'luxam': 'Mobile app and admin dashboard for Luxam Oils. Supervised the backend and coordinated a cross-functional team to ship iOS and Android on schedule.',
    'lootah-shop': 'Owned end-to-end: backend API, Flutter mobile app and admin dashboard for the complete retail ecosystem of YS Lootah\'s shopping platform.',
    'lootah-ecommerce': 'Backend API for Lootah\'s main e-commerce mobile app: product catalog, cart, checkout, order management and delivery tracking in one API.',
  },
  ar: {
    'damin': 'CRM لإدارة العملاء المحتملين والتأمين مع Pipeline كامل من Contact إلى Issue، ومحرك مراحل مركزي وحقول JSONB مخصصة وتقارير وواجهة ثنائية اللغة.',
    'mindtrax': 'موقع منتج بالذكاء الاصطناعي على mindtraxai.com: تصميم وتطوير كامل، صفحة هبوط، عرض للمنتج، وتدفق ترحيب للمستخدمين الجدد، مبني بـ Laravel وReact.',
    'procurehub': 'منصة مشتريات B2B على procurehub.ae: إدارة الموردين، تدفق طلبات الأسعار، تتبع أوامر الشراء، ولوحة إدارة كاملة، مبنية بـ Laravel وVue.js.',
    'nottingham-mep': 'موقع شركة هندسة MEP على nottingham-mep.com: معرض للمشاريع، كتالوج الخدمات، صفحات الفريق، ونماذج لجذب العملاء، بقالب WordPress مخصص.',
    'ysl-robotics': 'موقع شركة تقنية على yslootahrobotics.com: عرض المنتجات، نظرة على القدرات، كتالوج حلول الروبوتات، ونموذج تواصل لجذب العملاء، مبني بـ Laravel وReact.',
    'leadsbox': 'نظام CRM بالذكاء الاصطناعي على leadsbox.ae: صندوق وارد موحّد لعملاء Meta وGoogle وTikTok، توزيع تلقائي خلال 1.2 ثانية، وتسجيل صوتي لكل مكالمة.',
    'marah': 'تطبيق لإدارة المزارع والمواشي يربط المُربّين والأطباء البيطريين والتجّار: إدارة القطيع، سوق إلكتروني، حجز الأطباء، ودعم العربية والإنجليزية.',
    'reparee': 'نظام تشغيل للورشة الحديثة: الاستقبال، توزيع الفنيين، القطع، الفوترة والتحليلات على خط زمني واحد قابل للتدقيق، في ورش بـ 14 دولة.',
    'sufra-pro': 'نظام سحابي متكامل لإدارة المطاعم: نقطة بيع أونلاين وأوفلاين، شاشة مطبخ، أكشاك طلب ذاتي، مخزون، توصيل وولاء، لعدة فروع من لوحة واحدة.',
    'we-publishing': 'منصة SaaS تعليمية مخصّصة على Laravel 10 بقاعدة بيانات لكل مستأجر، مع مكتبة كتب رقمية وبوابة طالب ودردشة فورية وترجمة عربية كاملة.',
    'ucofy': 'خمسة تطبيقات متكاملة تشغّل دورة جمع زيت الطهي المستعمل في الإمارات، من مراقبة الخزانات بـ IoT إلى توزيع السائقين والتقارير التنظيمية.',
  },
}

/** Meta description for a case study: the short snippet when one exists, else the summary. */
export function getProjectMetaDescription(locale: string, slug: string, summary: string): string {
  return META_DESCRIPTIONS[locale === 'ar' ? 'ar' : 'en'][slug] ?? summary
}

/** Lower-case tag without version numbers: 'Laravel 11' -> 'laravel'. */
const tagKey = (tag: string) => tag.toLowerCase().replace(/\s*\d+(\.\d+)*$/, '').trim()

let relatedCache: Record<string, string[]> | null = null

/**
 * Related case studies (slugs), the same in every locale: the most similar projects by shared
 * work-type filters and stack tags. Among equals the one with fewer incoming links so far wins,
 * so every case study is linked from other case studies, not only from the Work page.
 */
export function getRelatedProjectSlugs(slug: string, count = 3): string[] {
  if (!relatedCache) {
    const details = getProjectDetails('en')
    const slugs = Object.keys(details).sort()
    const inbound: Record<string, number> = Object.fromEntries(slugs.map(s => [s, 0]))
    const score = (a: ProjectDetail, b: ProjectDetail) => {
      const filters = a.filterTags.filter(f => b.filterTags.includes(f)).length
      const tagsB = new Set([...b.tags, ...b.techStack].map(tagKey))
      const tags = new Set([...a.tags, ...a.techStack].map(tagKey).filter(t => tagsB.has(t))).size
      return filters * 2 + tags
    }
    relatedCache = {}
    for (const s of slugs) {
      const self = details[s]
      const picks = slugs
        .filter(o => o !== s && o !== self.next.slug)
        .map(o => ({ o, sc: score(self, details[o]) }))
        .sort((x, y) => y.sc - x.sc || inbound[x.o] - inbound[y.o] || x.o.localeCompare(y.o))
        .slice(0, count)
        .map(x => x.o)
      for (const p of picks) inbound[p]++
      relatedCache[s] = picks
    }
    // Every case study needs at least 2 links from other case studies (related lists or "next").
    for (const s of slugs) inbound[details[s].next.slug]++
    // A case study whose Work card links to the live site (or has no card) gets one more.
    const minFor = (t: string) => (details[t].external ? 3 : 2)
    for (const target of slugs) {
      while (inbound[target] < minFor(target)) {
        // Most similar source that does not link here yet, swapping out its pick with the most spare links.
        const swap = slugs
          .filter(src => src !== target && details[src].next.slug !== target && !relatedCache![src].includes(target))
          .map(src => {
            const drop = relatedCache![src].filter(p => inbound[p] > minFor(p)).sort((a, b) => inbound[b] - inbound[a])[0]
            return { src, drop, sc: score(details[src], details[target]) }
          })
          .filter(x => x.drop)
          .sort((x, y) => y.sc - x.sc || x.src.localeCompare(y.src))[0]
        if (!swap) break
        relatedCache[swap.src] = relatedCache[swap.src].map(p => (p === swap.drop ? target : p))
        inbound[swap.drop]--
        inbound[target]++
      }
    }
  }
  return relatedCache[slug] ?? []
}
