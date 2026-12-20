'use client'

import { useState } from 'react'
import { Article, CalendarBlank, Check, Clock, LinkSimple, Scales, Tag, Wrench } from '@phosphor-icons/react'
import type { PostKind } from '@/lib/blog-kind'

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
  const KindIcon = kind === 'tutorial' ? Wrench : kind === 'comparison' ? Scales : Article
  const rows = [
    { icon: Tag, label: labels.category, value: category },
    { icon: KindIcon, label: labels.type, value: kindLabel },
    { icon: CalendarBlank, label: labels.date, value: isoDate ? <time dateTime={isoDate}>{date}</time> : date },
    { icon: Clock, label: labels.readingTime, value: readTime },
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
          <Icon size={18} aria-hidden />
          <div>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        </div>
      ))}
      <div className="post-meta-row">
        {copied ? <Check size={18} aria-hidden /> : <LinkSimple size={18} aria-hidden />}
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
