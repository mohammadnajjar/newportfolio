'use client'

import { useState } from 'react'
import { useTranslations } from 'next-intl'

const filterIds = [
  { id: 'all',      key: 'stackAll' },
  { id: 'arch',     key: 'stackArch' },
  { id: 'backend',  key: 'stackBackend' },
  { id: 'database', key: 'stackDatabase' },
  { id: 'devops',   key: 'stackDevops' },
  { id: 'frontend', key: 'stackFrontend' },
  { id: 'lang',     key: 'stackLang' },
]

type IconSpec =
  | { slug: string; color: string }
  | { url: string }

type Tech = { name: string; cats: string[]; icon: IconSpec }

const AWS_ICON: IconSpec = { url: '/icons/aws.svg' }

const stack: Tech[] = [
  { name: '.NET',           cats: ['backend'],              icon: { slug: 'dotnet',             color: '512BD4' } },
  { name: 'ArgoCD',         cats: ['devops'],               icon: { slug: 'argo',               color: 'EF7B4D' } },
  { name: 'AWS',            cats: ['devops', 'arch'],       icon: AWS_ICON },
  { name: 'AWS ECR',        cats: ['devops'],               icon: AWS_ICON },
  { name: 'AWS EKS',        cats: ['devops', 'arch'],       icon: AWS_ICON },
  { name: 'Angular',        cats: ['frontend'],             icon: { slug: 'angular',            color: 'DD0031' } },
  { name: 'Azure',          cats: ['devops', 'arch'],       icon: { url: '/icons/azure.svg' } },
  { name: 'Claude API',     cats: ['backend', 'arch'],      icon: { slug: 'claude',             color: 'D97757' } },
  { name: 'Dart',           cats: ['lang'],                 icon: { slug: 'dart',               color: '0175C2' } },
  { name: 'Django',         cats: ['backend'],              icon: { slug: 'django',             color: '092E20' } },
  { name: 'Docker',         cats: ['devops'],               icon: { slug: 'docker',             color: '2496ED' } },
  { name: 'Firebase',       cats: ['backend', 'database'],  icon: { slug: 'firebase',           color: 'FFCA28' } },
  { name: 'Flutter',        cats: ['frontend'],             icon: { slug: 'flutter',            color: '02569B' } },
  { name: 'GitHub Actions', cats: ['devops'],               icon: { slug: 'githubactions',      color: '2088FF' } },
  { name: 'Google Cloud',   cats: ['devops', 'arch'],       icon: { slug: 'googlecloud',        color: '4285F4' } },
  { name: 'Google Gemini',  cats: ['backend'],              icon: { slug: 'googlegemini',       color: '8E75B2' } },
  { name: 'Grafana',        cats: ['devops'],               icon: { slug: 'grafana',            color: 'F46800' } },
  { name: 'GraphQL',        cats: ['backend', 'arch'],      icon: { slug: 'graphql',            color: 'E10098' } },
  { name: 'Java',           cats: ['lang'],                 icon: { slug: 'openjdk',            color: '000000' } },
  { name: 'Kotlin',         cats: ['lang'],                 icon: { slug: 'kotlin',             color: '7F52FF' } },
  { name: 'Kubernetes',     cats: ['devops', 'arch'],       icon: { slug: 'kubernetes',         color: '326CE5' } },
  { name: 'Laravel',        cats: ['backend'],              icon: { slug: 'laravel',            color: 'FF2D20' } },
  { name: 'Laravel Reverb', cats: ['backend', 'arch'],      icon: { slug: 'pusher',             color: '300D4F' } },
  { name: 'Livewire',       cats: ['frontend'],             icon: { slug: 'livewire',           color: '4E56A6' } },
  { name: 'MCP servers',    cats: ['backend', 'arch'],      icon: { slug: 'modelcontextprotocol', color: '000000' } },
  { name: 'MongoDB',       cats: ['database'],             icon: { slug: 'mongodb',            color: '47A248' } },
  { name: 'MySQL',          cats: ['database'],             icon: { slug: 'mysql',              color: '4479A1' } },
  { name: 'Nest.js',        cats: ['backend'],              icon: { slug: 'nestjs',             color: 'E0234E' } },
  { name: 'Next.js',        cats: ['frontend'],             icon: { slug: 'nextdotjs',          color: '000000' } },
  { name: 'PHP',            cats: ['lang'],                 icon: { slug: 'php',                color: '777BB4' } },
  { name: 'PWA',            cats: ['frontend'],             icon: { slug: 'pwa',                color: '5A0FC8' } },
  { name: 'Pest',           cats: ['devops'],               icon: { url: '/icons/ph-flask.svg' } },
  { name: 'Playwright',     cats: ['devops'],               icon: { url: '/icons/ph-test-tube.svg' } },
  { name: 'PostgreSQL',     cats: ['database'],             icon: { slug: 'postgresql',         color: '4169E1' } },
  { name: 'Prometheus',     cats: ['devops', 'arch'],       icon: { slug: 'prometheus',         color: 'E6522C' } },
  { name: 'Python',         cats: ['lang'],                 icon: { slug: 'python',             color: '3776AB' } },
  { name: 'Queue Workers',  cats: ['backend', 'arch'],      icon: { slug: 'redis',              color: 'DC382D' } },
  { name: 'Redis',          cats: ['database', 'backend'],  icon: { slug: 'redis',              color: 'DC382D' } },
  { name: 'React',          cats: ['frontend'],             icon: { slug: 'react',              color: '61DAFB' } },
  { name: 'SQL Server',     cats: ['database'],             icon: { url: '/icons/mssqlserver.svg' } },
  { name: 'Stripe',         cats: ['backend'],              icon: { slug: 'stripe',             color: '635BFF' } },
  { name: 'Swift',          cats: ['lang'],                 icon: { slug: 'swift',              color: 'F05138' } },
  { name: 'Tailwind CSS',   cats: ['frontend'],             icon: { slug: 'tailwindcss',        color: '06B6D4' } },
  { name: 'Three.js',       cats: ['frontend'],             icon: { slug: 'threedotjs',         color: '000000' } },
  { name: 'Twilio',         cats: ['backend'],              icon: { url: '/icons/ph-chat-text.svg' } },
  { name: 'TypeScript',     cats: ['lang', 'frontend'],     icon: { slug: 'typescript',         color: '3178C6' } },
  { name: 'Vite',           cats: ['frontend', 'devops'],   icon: { slug: 'vite',               color: '9135FF' } },
  { name: 'Vue.js',         cats: ['frontend'],             icon: { slug: 'vuedotjs',           color: '4FC08D' } },
]

export default function TechStack() {
  const [active, setActive] = useState('all')
  const t = useTranslations('filters')

  const visible = active === 'all'
    ? stack
    : stack.filter(tech => tech.cats.includes(active))

  return (
    <div>
      <div className="filter-bar">
        {filterIds.map(f => (
          <button
            key={f.id}
            type="button"
            className={`filter-chip${active === f.id ? ' active' : ''}`}
            onClick={() => setActive(f.id)}
          >
            {t(f.key)}
          </button>
        ))}
      </div>

      <div className="tech-stack-grid">
        {visible.map(tech => {
          const src = 'url' in tech.icon
            ? tech.icon.url
            : `/icons/${tech.icon.slug}-${tech.icon.color}.svg`
          return (
            <div key={tech.name} className="tech-item">
              <span className="tech-item-logo">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={src}
                  alt=""
                  width={20}
                  height={20}
                  loading="lazy"
                  decoding="async"
                />
              </span>
              <span>{tech.name}</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
