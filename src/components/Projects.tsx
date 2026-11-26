import { useLanguage } from '../data/localization'
import { ArrowUpRight, FolderGit2 } from 'lucide-react'
import { projects } from '../data/portfolioData'
import { SectionTitle } from './SectionTitle'

export function Projects({ standalone = false }: { standalone?: boolean }) {
  const { t } = useLanguage()
  const ProjectHeading = standalone ? 'h2' : 'h3'

  return (
    <section id={standalone ? 'projects' : undefined} tabIndex={standalone ? -1 : undefined}>
      {standalone ? (
        <h1 className="border-b border-line pb-3 text-2xl font-semibold tracking-tight">{t('Проєкти')}</h1>
      ) : (
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
          <SectionTitle title={t('Вибрані проєкти')} />
          <a href="#projects" className="text-sm text-link hover:underline print:hidden">{t('Усі проєкти')}</a>
        </div>
      )}
      <ul className="mt-3 grid gap-3 sm:grid-cols-2">
        {projects.map(({ title, description, stack, image, demoUrl, githubUrl }) => {
          const projectUrl = demoUrl !== '#' ? demoUrl : githubUrl
          return (
            <li key={title} className="overflow-hidden rounded-xl border border-line bg-canvas print:break-inside-avoid">
              <article>
                <img
                  src={`${import.meta.env.BASE_URL}${image.slice(1)}`}
                  alt=""
                  width={720}
                  height={420}
                  loading="lazy"
                  decoding="async"
                  className="aspect-video w-full border-b border-line bg-panel object-cover"
                />
                <div className="space-y-2 p-3.5">
                  <div className="flex items-start gap-2">
                    <FolderGit2 size={17} aria-hidden="true" className="mt-0.5 shrink-0 text-accent" />
                    <ProjectHeading className="min-w-0 flex-1 font-semibold tracking-tight">
                      {projectUrl === '#' ? title : (
                        <a href={projectUrl} className="group flex items-center justify-between gap-2 hover:underline">
                          {title}
                          <ArrowUpRight size={15} aria-hidden="true" className="shrink-0 text-muted group-hover:text-ink" />
                        </a>
                      )}
                    </ProjectHeading>
                  </div>
                  <p className="text-sm leading-relaxed text-muted">{t(description)}</p>
                  <p className="text-sm text-muted">{stack.map(item => t(item)).join(' · ')}</p>
                  {demoUrl !== '#' && githubUrl !== '#' && (
                    <a href={githubUrl} className="inline-block text-sm text-link hover:underline">{t('Вихідний код')}</a>
                  )}
                </div>
              </article>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
