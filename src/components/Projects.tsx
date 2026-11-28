import { useState } from 'react'
import { FolderGit2 } from 'lucide-react'
import { useLanguage } from '../data/localization'
import type { Project, ProjectsResponse, WriteContent } from '../data/api'
import type { useApiContent } from '../data/useApiContent'
import { SectionTitle } from './SectionTitle'
import { ContentMarkdown } from './ContentMarkdown'
import { PublicContentStatus } from './PublicContentStatus'
import { ProjectEditor } from './admin/ProjectEditor'

const builtInCovers = new Set(['project-microcycle.svg', 'project-devblog.svg', 'project-spotify.svg'])

export function Projects({ standalone = false, result, photoRevisions, refresh, write }: {
  standalone?: boolean
  result: ReturnType<typeof useApiContent<ProjectsResponse>>
  photoRevisions: Record<number, number>
  refresh: (replacedPhotoId?: number) => void
  write?: WriteContent
}) {
  const { language, t } = useLanguage()
  const [editor, setEditor] = useState<Project | 'new' | null>(null)
  const ProjectHeading = standalone ? 'h2' : 'h3'
  const items = result.status === 'ready' ? result.data?.items ?? [] : []

  return (
    <section id={standalone ? 'projects' : undefined} tabIndex={standalone ? -1 : undefined}>
      {standalone ? (
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-3">
          <h1 className="text-2xl font-semibold tracking-tight">{t('Проєкти')}</h1>
          {write && <button type="button" className="cv-button print:hidden" onClick={() => setEditor('new')}>{t('Додати проєкт')}</button>}
        </div>
      ) : (
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
          <SectionTitle title={t('Вибрані проєкти')} />
          <a href="#projects" className="text-sm text-link hover:underline print:hidden">{t('Усі проєкти')}</a>
        </div>
      )}
      {result.status !== 'ready' ? <PublicContentStatus status={result.status} /> : !items.length && (
        <p className="mt-4 text-sm text-muted">{t('Проєктів поки немає.')}</p>
      )}
      {result.status === 'error' && (
        <button type="button" className="cv-button mt-2" onClick={() => refresh()}>{t('Повторити')}</button>
      )}
      {items.length > 0 && (
        <ul className="mt-3 grid gap-3 sm:grid-cols-2">
          {items.map(project => {
            const { id, title, descriptions, stack, photoUrl, coverAsset } = project
            const photoRevision = photoRevisions[id]
            const src = photoUrl
              ? (photoRevision ? `${photoUrl}?v=${photoRevision}` : photoUrl)
              : (coverAsset && builtInCovers.has(coverAsset) ? `${import.meta.env.BASE_URL}${coverAsset}` : null)
            const descriptionLocale = descriptions[language] ? language : language === 'uk' ? 'en' : 'uk'

            return (
              <li key={id} className="min-w-0 overflow-hidden rounded-xl border border-line bg-canvas print:break-inside-avoid">
                <article>
                  {src && (
                    <img
                      src={src}
                      alt=""
                      width={720}
                      height={420}
                      loading="lazy"
                      decoding="async"
                      className="aspect-video w-full border-b border-line bg-panel object-cover"
                    />
                  )}
                  <div className="space-y-2 p-3.5">
                    <div className="flex items-start gap-2">
                      <FolderGit2 size={17} aria-hidden="true" className="mt-0.5 shrink-0 text-accent" />
                      <ProjectHeading className="min-w-0 flex-1 break-words font-semibold tracking-tight">{title}</ProjectHeading>
                    </div>
                    <div lang={descriptionLocale} className="blog-markdown text-sm text-muted">
                      <ContentMarkdown>{descriptions[descriptionLocale] ?? ''}</ContentMarkdown>
                    </div>
                    <p className="break-words text-sm text-muted">{stack.map(item => t(item)).join(' · ')}</p>
                    {write && (
                      <button type="button" className="cv-button print:hidden" aria-label={`${t('Редагувати проєкт')} – ${title}`} onClick={() => setEditor(project)}>
                        {t('Редагувати проєкт')}
                      </button>
                    )}
                  </div>
                </article>
              </li>
            )
          })}
        </ul>
      )}
      {write && editor && (
        <ProjectEditor project={editor === 'new' ? undefined : editor} write={write} onClose={() => setEditor(null)} onSave={replacedPhotoId => {
          setEditor(null)
          refresh(replacedPhotoId)
        }} />
      )}
    </section>
  )
}
