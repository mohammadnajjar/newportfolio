'use client'

import { useState, useTransition } from 'react'
import { useTranslations, useLocale } from 'next-intl'
import { Link, usePathname, useRouter } from '@/lib/i18n/navigation'
import { IconText, MenuIcon, XIcon } from '@/modules/icons'

const navIds = ['work', 'services', 'process', 'experience', 'blog', 'faq'] as const

export default function SiteNav({ active }: { active?: string }) {
  const [open, setOpen] = useState(false)
  const t = useTranslations('nav')
  const locale = useLocale()
  const pathname = usePathname()
  const router = useRouter()
  const [, startTransition] = useTransition()

  const switchLocale = (next: 'en' | 'ar') => {
    if (next === locale) return
    startTransition(() => {
      router.replace(pathname, { locale: next })
    })
  }

  return (
    <div className="container">
      <nav className="site-nav">
        <Link href="/" className="logo">Mohammad Najjar</Link>
        <div className={`nav-links${open ? ' open' : ''}`}>
          {navIds.map(id => (
            <Link
              key={id}
              href={`/${id}`}
              className={active === id ? 'active' : ''}
            >
              {t(id)}
            </Link>
          ))}
        </div>
        <div className="nav-lang" role="group" aria-label={t('language')}>
          {/* Real links so every page links to its other-language twin; the click still switches in place. */}
          <Link
            href={pathname}
            locale="en"
            hrefLang="en"
            className={`nav-lang-btn${locale === 'en' ? ' active' : ''}`}
            onClick={e => { e.preventDefault(); switchLocale('en') }}
            aria-current={locale === 'en' ? 'true' : undefined}
          >
            EN
          </Link>
          <Link
            href={pathname}
            locale="ar"
            hrefLang="ar"
            className={`nav-lang-btn${locale === 'ar' ? ' active' : ''}`}
            onClick={e => { e.preventDefault(); switchLocale('ar') }}
            aria-current={locale === 'ar' ? 'true' : undefined}
          >
            ع
          </Link>
        </div>
        <Link href="/contact" className="nav-cta"><IconText text={t('hireMe')} /></Link>
        <button
          className="nav-toggle"
          aria-label={t('toggle')}
          aria-expanded={open}
          onClick={() => setOpen(o => !o)}
        >
          {open ? <XIcon size={22} /> : <MenuIcon size={22} />}
        </button>
      </nav>
    </div>
  )
}
