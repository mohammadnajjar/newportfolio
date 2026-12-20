'use client'

import { useTranslations } from 'next-intl'
import { ApiIcon, BrowserIcon, ChatTextIcon, CloudIcon, CodeIcon, DatabaseIcon, FlaskIcon, TestTubeIcon, TreeStructureIcon } from '@/modules/icons'
import StackIndex, { type StackItem, type StackMark } from '@/modules/experience/StackIndex'

const groups = [
  { id: 'arch',     key: 'stackArch', Glyph: TreeStructureIcon },
  { id: 'backend',  key: 'stackBackend', Glyph: ApiIcon },
  { id: 'database', key: 'stackDatabase', Glyph: DatabaseIcon },
  { id: 'devops',   key: 'stackDevops', Glyph: CloudIcon },
  { id: 'frontend', key: 'stackFrontend', Glyph: BrowserIcon },
  { id: 'lang',     key: 'stackLang', Glyph: CodeIcon },
] as const

const AWS_ICON: StackMark = { url: '/icons/aws-plain.svg' }

const stack: StackItem[] = [
  { name: '.NET',           cats: ['backend'],              icon: { slug: 'dotnet',             color: '512BD4' } },
  { name: 'ArgoCD',         cats: ['devops'],               icon: { slug: 'argo',               color: 'EF7B4D' } },
  { name: 'AWS',            cats: ['devops', 'arch'],       icon: AWS_ICON },
  { name: 'AWS ECR',        cats: ['devops'],               icon: AWS_ICON },
  { name: 'AWS EKS',        cats: ['devops', 'arch'],       icon: AWS_ICON },
  { name: 'Angular',        cats: ['frontend'],             icon: { slug: 'angular',            color: 'DD0031' } },
  { name: 'Azure',          cats: ['devops', 'arch'],       icon: { url: '/icons/azure-plain.svg' } },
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
  { name: 'Pest',           cats: ['devops'],               icon: { Icon: FlaskIcon } },
  { name: 'Playwright',     cats: ['devops'],               icon: { Icon: TestTubeIcon } },
  { name: 'PostgreSQL',     cats: ['database'],             icon: { slug: 'postgresql',         color: '4169E1' } },
  { name: 'Prometheus',     cats: ['devops', 'arch'],       icon: { slug: 'prometheus',         color: 'E6522C' } },
  { name: 'Python',         cats: ['lang'],                 icon: { slug: 'python',             color: '3776AB' } },
  { name: 'Queue Workers',  cats: ['backend', 'arch'],      icon: { slug: 'redis',              color: 'DC382D' } },
  { name: 'Redis',          cats: ['database', 'backend'],  icon: { slug: 'redis',              color: 'DC382D' } },
  { name: 'React',          cats: ['frontend'],             icon: { slug: 'react',              color: '61DAFB' } },
  { name: 'SQL Server',     cats: ['database'],             icon: { url: '/icons/mssqlserver-plain.svg' } },
  { name: 'Stripe',         cats: ['backend'],              icon: { slug: 'stripe',             color: '635BFF' } },
  { name: 'Swift',          cats: ['lang'],                 icon: { slug: 'swift',              color: 'F05138' } },
  { name: 'Tailwind CSS',   cats: ['frontend'],             icon: { slug: 'tailwindcss',        color: '06B6D4' } },
  { name: 'Three.js',       cats: ['frontend'],             icon: { slug: 'threedotjs',         color: '000000' } },
  { name: 'Twilio',         cats: ['backend'],              icon: { Icon: ChatTextIcon } },
  { name: 'TypeScript',     cats: ['lang', 'frontend'],     icon: { slug: 'typescript',         color: '3178C6' } },
  { name: 'Vite',           cats: ['frontend', 'devops'],   icon: { slug: 'vite',               color: '9135FF' } },
  { name: 'Vue.js',         cats: ['frontend'],             icon: { slug: 'vuedotjs',           color: '4FC08D' } },
]

export default function TechStack() {
  const t = useTranslations('filters')
  return (
    <StackIndex
      groups={groups.map(g => ({ id: g.id, label: t(g.key), Glyph: g.Glyph }))}
      allLabel={t('stackAll')}
      filterLabel={t('filterLabel')}
      items={stack}
    />
  )
}
