'use client'

import { useEffect, useState } from 'react'

interface TOCItem {
  id: string
  label: string
}

/** Sticky "Contents" list beside the article; the section being read is highlighted. */
export default function BlogTOC({ items, title = 'Contents' }: { items: TOCItem[]; title?: string }) {
  const [activeId, setActiveId] = useState<string>('')

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        const visible = entries.filter(e => e.isIntersecting)
        if (visible.length > 0) {
          setActiveId(visible[0].target.id)
        }
      },
      { rootMargin: '-20% 0px -70% 0px', threshold: 0 }
    )

    items.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [items])

  if (!items.length) return <div className="post-toc" aria-hidden />

  return (
    <nav className="post-toc" aria-label={title}>
      <div className="post-toc-title">{title}</div>
      {items.map(item => (
        <a key={item.id} href={`#${item.id}`} className={activeId === item.id ? 'on' : undefined} aria-current={activeId === item.id ? 'location' : undefined}>
          {item.label}
        </a>
      ))}
    </nav>
  )
}
