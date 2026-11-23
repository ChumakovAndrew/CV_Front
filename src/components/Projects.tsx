import { useLanguage } from '../data/localization'
import { FileText, FolderGit2 } from 'lucide-react'
import { projects } from '../data/portfolioData'
import { SectionTitle } from './SectionTitle'

export function Projects({ standalone = false }: { standalone?: boolean }) {
  const { t } = useLanguage()
  const ProjectHeading = standalone ? 'h2' : 'h3'
  const ReadmeHeading = standalone ? 'h3' : 'h4'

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
        {projects.map(({ title, description, stack, demoUrl, githubUrl }) => (
          <li key={title} className="overflow-hidden rounded-lg border border-line print:break-inside-avoid">
            <article>
              <div className="flex items-center gap-2 border-b border-line bg-panel p-3">
                <FolderGit2 size={17} aria-hidden="true" className="shrink-0 text-accent" />
                <ProjectHeading className="font-semibold">{title}</ProjectHeading>
              </div>
              <div className="space-y-3 p-3">
                <div>
                  <ReadmeHeading className="flex items-center gap-1.5 font-mono text-xs font-medium text-muted">
                    <FileText size={14} aria-hidden="true" /> README
                  </ReadmeHeading>
                  <p className="mt-1 text-sm leading-relaxed">{t(description)}</p>
                </div>
                <ul className="flex flex-wrap gap-2">
                  {stack.map((item) => (
                    <li key={item} className="rounded-md bg-skill px-2 py-0.5 text-sm text-skill-ink">{t(item)}</li>
                  ))}
                </ul>
                {(demoUrl !== '#' || githubUrl !== '#') && (
                  <div className="flex flex-wrap gap-3 text-sm text-link">
                    {demoUrl !== '#' && <a href={demoUrl} className="hover:underline">{t('Демо')}</a>}
                    {githubUrl !== '#' && <a href={githubUrl} className="hover:underline">{t('Вихідний код')}</a>}
                  </div>
                )}
              </div>
            </article>
          </li>
        ))}
      </ul>
    </section>
  )
}
