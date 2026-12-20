import type { ReactElement } from 'react'
import { getTranslations } from 'next-intl/server'
import { Link } from '@/lib/i18n/navigation'
import { Icon } from '@/modules/icons'
import AlignedWith from '@/modules/common/AlignedWith'

type HeadlineKey = 'talk' | 'contact' | ''

function Headline({ headline, t }: { headline: HeadlineKey; t: (k: string) => string }): ReactElement {
  if (headline === 'talk') {
    return (
      <>
        {t('headlineTalk1')} <span className="serif">{t('headlineTalk2')}</span> {t('headlineTalk3')}
      </>
    )
  }
  if (headline === 'contact') {
    return (
      <>
        {t('headlineContact1')} <span className="serif">{t('headlineContact2')}</span>
      </>
    )
  }
  return (
    <>
      {t('headlineDefault1')} <span className="serif">{t('headlineDefault2')}</span>
    </>
  )
}

/**
 * Footer: the call to action on top, then three short columns (work, writing and tools, contact)
 * and a bottom bar. Icons from Phosphor, one weight.
 */
export default async function SiteFooter({ headline = '' }: { headline?: HeadlineKey }) {
  const t = await getTranslations('footer')
  const tNav = await getTranslations('nav')

  return (
    <footer>
      <div className="container">
        <div className="footer-cta">
          <div className="footer-huge">
            <Headline headline={headline} t={t} />
          </div>
          <div className="footer-cta-side">
            <p>{t('replyNote')}</p>
            <a href="mailto:mohammadnajjamgl@gmail.com?subject=Project%20Inquiry" className="btn-big on-dark">
              {t('sendMessage')} <span className="arrow"><Icon name="arrow-up-right" mirror={false} /></span>
            </a>
          </div>
        </div>

        <div className="footer-cols">
          <nav className="footer-col" aria-label={t('groupWork')}>
            <h4>{t('groupWork')}</h4>
            <Link href="/work">{tNav('work')}</Link>
            <Link href="/services">{tNav('services')}</Link>
            <Link href="/process">{tNav('process')}</Link>
            <Link href="/experience">{tNav('experience')}</Link>
            <Link href={'/about' as never}>{t('about')}</Link>
          </nav>

          <nav className="footer-col" aria-label={t('groupContent')}>
            <h4>{t('groupContent')}</h4>
            <Link href="/blog">{tNav('blog')}</Link>
            <Link href={'/tools' as never}>{tNav('tools')}</Link>
            <Link href="/glossary">{t('glossary')}</Link>
            <Link href="/faq">{tNav('faq')}</Link>
            <Link href="/contact">{tNav('contact')}</Link>
          </nav>

          <div className="footer-col">
            <h4>{t('connect')}</h4>
            <a href="mailto:mohammadnajjamgl@gmail.com"><Icon name="mail" size={18} /> {t('email')}</a>
            <a href="https://wa.me/971501026045" target="_blank" rel="noopener noreferrer"><Icon name="whatsapp" size={18} /> {t('whatsapp')}</a>
            <a href="https://cal.com/mohammadnajjar/30min" target="_blank" rel="noopener noreferrer"><Icon name="calendar" size={18} /> {t('bookCall')}</a>
            <a href="https://linkedin.com/in/mglnaj" target="_blank" rel="noopener noreferrer"><Icon name="linkedin" size={18} /> {t('linkedin')}</a>
            <a href="https://github.com/mohammadnajjar" target="_blank" rel="noopener noreferrer"><Icon name="github" size={18} /> {t('github')}</a>
          </div>
        </div>

        <AlignedWith />

        <div className="footer-bottom">
          <span>© 2026 Mohammad Najjar. {t('rights')}.</span>
          <span>{t('location')}</span>
          <a href="#" className="footer-top-link"><Icon name="arrow-up" size={14} /> {t('backToTop')}</a>
        </div>
      </div>
    </footer>
  )
}
