import { useLocale, useTranslations } from 'next-intl'

/**
 * Quiet strip of text links to the national digital programmes the work follows.
 * Text only on purpose: no government marks are shown, so nothing implies endorsement.
 */
export default function AlignedWith() {
  const t = useTranslations('footer')
  const ar = useLocale() === 'ar'
  const items: Array<[string, string]> = [
    [t('alignedVision'), ar ? 'https://www.vision2030.gov.sa/ar/' : 'https://www.vision2030.gov.sa/en/'],
    [t('alignedUaeDigital'), ar ? 'https://u.ae/ar/about-the-uae/digital-uae/digital-transformation' : 'https://u.ae/en/about-the-uae/digital-uae/digital-transformation'],
    [t('alignedUaeAi'), 'https://ai.gov.ae/strategy/'],
    [t('alignedDubai'), 'https://www.digitaldubai.ae/'],
    [t('alignedAbuDhabi'), 'https://www.tamm.abudhabi/'],
  ]
  return (
    <div className="aligned-with">
      <p className="aligned-label">{t('alignedLabel')}</p>
      <ul className="aligned-list">
        {items.map(([name, href]) => (
          <li key={href}>
            <a href={href} target="_blank" rel="noopener noreferrer nofollow">{name}</a>
          </li>
        ))}
      </ul>
      <p className="aligned-note">{t('alignedDisclaimer')}</p>
    </div>
  )
}
