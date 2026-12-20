'use client'

import { useCallback, useEffect, useId, useRef, useState } from 'react'
import { useTranslations } from 'next-intl'
import { CalendarBlank, ChatCircleDots, EnvelopeSimple, WhatsappLogo, X } from '@phosphor-icons/react'
import { usePathname } from '@/lib/i18n/navigation'
import { appConfig } from '@/config/app.config'
import styles from './ContactFab.module.css'

/**
 * Floating contact button: one tap opens WhatsApp, email and the free call booking.
 * Hrefs stay plain wa.me / mailto: / cal.com links so the GTM click listener in the
 * locale layout records whatsapp_click, email_click and book_call.
 * Hidden on /contact, which already lists the same channels.
 */
export default function ContactFab() {
  const t = useTranslations('contactFab')
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const firstLinkRef = useRef<HTMLAnchorElement>(null)
  const menuId = useId()

  const close = useCallback((returnFocus: boolean) => {
    setOpen(false)
    if (returnFocus) buttonRef.current?.focus()
  }, [])

  useEffect(() => {
    if (!open) return
    firstLinkRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close(true)
    }
    const onPointer = (e: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) close(false)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onPointer)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onPointer)
    }
  }, [open, close])

  // Close when the page changes (client-side navigation keeps this component mounted).
  useEffect(() => setOpen(false), [pathname])

  if (pathname.replace(/\/$/, '') === '/contact') return null

  const items = [
    { href: appConfig.contact.whatsappUrl, label: t('whatsapp'), Icon: WhatsappLogo, external: true },
    { href: `mailto:${appConfig.contact.email}`, label: t('email'), Icon: EnvelopeSimple, external: false },
    { href: appConfig.contact.cal, label: t('book'), Icon: CalendarBlank, external: true },
  ]

  return (
    <div ref={rootRef} className={styles.root} data-open={open ? 'true' : 'false'}>
      <ul id={menuId} className={styles.menu} aria-hidden={!open}>
        {items.map(({ href, label, Icon, external }, i) => (
          <li key={href} style={{ '--i': items.length - 1 - i } as React.CSSProperties}>
            <a
              ref={i === 0 ? firstLinkRef : undefined}
              href={href}
              className={styles.item}
              tabIndex={open ? 0 : -1}
              onClick={() => setOpen(false)}
              {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            >
              <Icon size={22} weight="bold" aria-hidden />
              <span>{label}</span>
            </a>
          </li>
        ))}
      </ul>
      <button
        ref={buttonRef}
        type="button"
        className={styles.fab}
        aria-label={open ? t('close') : t('open')}
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen(o => !o)}
      >
        <ChatCircleDots className={styles.iconChat} size={26} weight="bold" aria-hidden />
        <X className={styles.iconClose} size={24} weight="bold" aria-hidden />
      </button>
    </div>
  )
}
