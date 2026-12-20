'use client'

import { useState } from 'react'
import type { PostKind } from '@/lib/blog-kind'
import { ArticleIcon, CalendarIcon, CheckIcon, ClockIcon, Icon, LinkIcon, ScalesIcon, TagIcon, WrenchIcon } from '@/modules/icons'

interface Props {
  labels: { category: string; type: string; date: string; readingTime: string; share: string; copy: string; copied: string }
  category: string
  kind: PostKind
  kindLabel: string
  date: string
  /** ISO date of `date`, for a machine-readable <time>. */
  isoDate?: string
  readTime: string
}

/** The article's side facts (category, type, date, reading time) and a copy-link button. */
export default function PostMeta({ labels, category, kind, kindLabel, date, isoDate, readTime }: Props) {
  const [copied, setCopied] = useState(false)
  const KindIcon = kind === 'tutorial' ? WrenchIcon : kind === 'comparison' ? ScalesIcon : ArticleIcon
  const rows = [
    { icon: TagIcon, label: labels.category, value: category },
    { icon: KindIcon, label: labels.type, value: kindLabel },
    { icon: CalendarIcon, label: labels.date, value: isoDate ? <time dateTime={isoDate}>{date}</time> : date },
    { icon: ClockIcon, label: labels.readingTime, value: readTime },
  ]

  async function copy() {
    try {
      await navigator.clipboard.writeText(window.location.href)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      /* clipboard blocked: nothing to do, the address bar still has the link */
    }
  }

  return (
    <dl className="post-meta">
      {rows.map(({ icon: Icon, label, value }) => (
        <div key={label} className="post-meta-row">
          <Icon size={18} />
          <div>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        </div>
      ))}
      <div className="post-meta-row">
        {copied ? <CheckIcon size={18} /> : <LinkIcon size={18} />}
        <div>
          <dt>{labels.share}</dt>
          <dd>
            <button type="button" className="post-meta-copy" onClick={copy} aria-live="polite">
              {copied ? labels.copied : labels.copy}
            </button>
          </dd>
        </div>
      </div>
    </dl>
  )
}
