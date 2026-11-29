import { ArrowUpRight } from 'lucide-react'
import type { Project } from '../data/api'
import { useLanguage } from '../data/localization'

export function ProjectLinks({ repositoryUrl, demoUrl }: Pick<Project, 'repositoryUrl' | 'demoUrl'>) {
  const { t } = useLanguage()
  const links = [
    { url: repositoryUrl, label: 'Репозиторій' },
    { url: demoUrl, label: 'Переглянути проєкт' },
  ]

  if (!repositoryUrl && !demoUrl) return null

  return (
    <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
      {links.map(({ url, label }) => url && (
        <a key={label} href={url} className="inline-flex items-center gap-1 font-medium text-link hover:underline">
          {t(label)}
          <ArrowUpRight size={14} aria-hidden="true" />
        </a>
      ))}
    </div>
  )
}
