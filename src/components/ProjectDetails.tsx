import { useState } from 'react'
import { projectCover, projectDescription } from '../data/projectContent'
import { useLanguage } from '../data/localization'
import type { Project, WriteContent } from '../data/api'
import { ContentMarkdown } from './ContentMarkdown'
import { PublicContentStatus } from './PublicContentStatus'
import { ProjectLinks } from './ProjectLinks'
import { ProjectEditor } from './admin/ProjectEditor'

export function ProjectDetails({ sectionId, project, status, photoRevision, refresh, write, onDelete }: {
  sectionId: string
  project: Project | null
  status: 'loading' | 'error' | 'ready'
  photoRevision?: number
  refresh: (replacedPhotoId?: number) => void
  write?: WriteContent
  onDelete: () => void
}) {
  const { language, t } = useLanguage()
  const [editing, setEditing] = useState(false)
  const cover = project && projectCover(project, photoRevision)
  const description = project && projectDescription(project, language)
  const title = project?.title ?? t(status === 'ready' ? 'Проєкт не знайдено' : 'Проєкти')

  return (
    <section id={sectionId} tabIndex={-1} className="mx-auto max-w-4xl space-y-5">
      <header className="space-y-3 border-b border-line pb-4">
        <a href="#projects" className="text-sm text-link hover:underline print:hidden">{t('Усі проєкти')}</a>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <h1 className="min-w-0 break-words text-2xl font-semibold tracking-tight sm:text-3xl">{title}</h1>
          {write && project && (
            <button type="button" className="cv-button print:hidden" onClick={() => setEditing(true)}>
              {t('Редагувати проєкт')}
            </button>
          )}
        </div>
      </header>
      {status !== 'ready' && <PublicContentStatus status={status} />}
      {status === 'error' && <button type="button" className="cv-button" onClick={() => refresh()}>{t('Повторити')}</button>}
      {project && description && (
        <article className="space-y-5">
          {cover && <img src={cover} alt="" className="max-h-[32rem] w-full rounded-xl border border-line bg-panel object-contain" />}
          <ProjectLinks repositoryUrl={project.repositoryUrl} demoUrl={project.demoUrl} />
          <div lang={description.locale} className="blog-markdown">
            <ContentMarkdown omitLeadingTitle={project.title}>{description.markdown}</ContentMarkdown>
          </div>
          <div className="space-y-2">
            <h2 className="text-sm font-semibold">{t('Стек технологій')}</h2>
            <ul role="list" className="flex flex-wrap gap-2">
              {project.stack.map((item, index) => (
                <li key={`${index}-${item}`} className="break-words rounded-md border border-line bg-panel px-2 py-1 text-sm text-muted">
                  {t(item)}
                </li>
              ))}
            </ul>
          </div>
        </article>
      )}
      {editing && write && project && (
        <ProjectEditor project={project} write={write} onClose={() => setEditing(false)} onSave={replacedPhotoId => {
          setEditing(false)
          refresh(replacedPhotoId)
        }} onDelete={() => {
          setEditing(false)
          onDelete()
        }} />
      )}
    </section>
  )
}
