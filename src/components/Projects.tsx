import { useState } from 'react'
import { ArrowUpRight, FolderGit2 } from 'lucide-react'
import { useLanguage } from '../data/localization'
import type { Project, ProjectsResponse, WriteContent } from '../data/api'
import type { useApiContent } from '../data/useApiContent'
import { SectionTitle } from './SectionTitle'
import { projectCover, projectDescription, projectExcerpt } from '../data/projectContent'
import { PublicContentStatus } from './PublicContentStatus'
import { ProjectLinks } from './ProjectLinks'
import { ProjectEditor } from './admin/ProjectEditor'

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
    <section className="@container" id={standalone ? 'projects' : undefined} tabIndex={standalone ? -1 : undefined}>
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
        <ul role="list" className="mt-3 divide-y divide-line">
          {items.map(project => {
            const { id, title, stack } = project
            const href = `#projects/${id}`
            const src = projectCover(project, photoRevisions[id])
            const { locale, markdown } = projectDescription(project, language)
            const excerpt = projectExcerpt(markdown)

            return (
              <li key={id} className="min-w-0 py-3.5 first:pt-0 last:pb-0 print:break-inside-avoid">
                <article className="flex flex-col items-start gap-3 @min-[30rem]:flex-row @min-[30rem]:gap-5">
                  {src && (
                    <a href={href} aria-label={title} tabIndex={-1} className={`block min-w-0 w-full @min-[30rem]:shrink-0 ${standalone ? '@min-[30rem]:w-2/5 @min-[30rem]:max-w-xs' : '@min-[30rem]:w-[calc(min(40%,20rem)-1.625rem)]'}`}>
                      <img
                        src={src}
                        alt=""
                        width={720}
                        height={420}
                        loading="lazy"
                        decoding="async"
                        className="aspect-video w-full rounded-lg border border-line bg-panel object-contain"
                      />
                    </a>
                  )}
                  <div className="flex min-w-0 flex-1 flex-col gap-2 self-stretch">
                    <div className="flex items-start gap-2">
                      <FolderGit2 size={17} aria-hidden="true" className="mt-0.5 shrink-0 text-accent" />
                      <ProjectHeading className="min-w-0 flex-1 break-words font-semibold tracking-tight">
                        <a href={href} className="flex items-start justify-between gap-2 text-link hover:underline">
                          {title}
                          <ArrowUpRight size={15} aria-hidden="true" className="mt-0.5 shrink-0 text-muted" />
                        </a>
                      </ProjectHeading>
                    </div>
                    {excerpt && (
                      <div className={src ? 'project-excerpt-slot' : undefined}>
                        <p lang={locale} className="project-excerpt break-words text-sm/5 text-muted">{excerpt}</p>
                      </div>
                    )}
                    <ProjectLinks repositoryUrl={project.repositoryUrl} demoUrl={project.demoUrl} />
                    {write && (
                      <button type="button" className="cv-button self-start print:hidden" aria-label={`${t('Редагувати проєкт')} – ${title}`} onClick={() => setEditor(project)}>
                        {t('Редагувати проєкт')}
                      </button>
                    )}
                    <p className="mt-auto break-words text-sm text-muted">{stack.map(item => t(item)).join(' · ')}</p>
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
