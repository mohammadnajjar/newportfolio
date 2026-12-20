/**
 * Application-wide configuration.
 * Anything that might change between environments lives here.
 */

export const appConfig = {
  site: {
    name: 'Mohammad Najjar',
    title: 'Mohammad Najjar · Solution Architect & Technical Lead, Dubai',
    description:
      'Solution Architect and Technical Lead in Dubai. 120+ production projects across SaaS, ERP, CRM and enterprise integrations for 14+ industries in the GCC.',
    url: 'https://mohammadnajjar.com',
    locale: 'en_US',
  },
  author: {
    name: 'Mohammad Najjar',
    role: 'Solution Architect & Technical Lead',
    location: 'Dubai, UAE',
    timezone: 'GMT+4',
    initials: 'MN',
  },
  analytics: {
    // Google Analytics 4 measurement id (public by design; it is in every page's HTML).
    gaId: 'G-J313BFYDM8',
    // Google Tag Manager container: loads GA4 (gaId) and the conversion event tags.
    gtmId: 'GTM-TF24CC65',
    // Microsoft Clarity project id (public, like gaId). Empty = Clarity is not loaded.
    clarityId: 'zw3a6kkjo2',
  },
  contact: {
    email: 'mohammadnajjamgl@gmail.com',
    whatsapp: '+971501026045',
    whatsappUrl: 'https://wa.me/971501026045',
    linkedin: 'https://www.linkedin.com/in/mglnaj',
    cal: 'https://cal.com/mohammadnajjar/30min',
  },
  stats: {
    yearsExperience: '6+',
    projectsShipped: '120+',
    teamLed: '11',
    linkedinFollowers: '25k+',
  },
} as const

export type AppConfig = typeof appConfig
