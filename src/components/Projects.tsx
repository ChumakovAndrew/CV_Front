import { FolderGit2 } from 'lucide-react'
import { projects } from '../data/portfolioData'
import { SectionTitle } from './SectionTitle'

export function Projects() {
  return (
    <section id="projects" tabIndex={-1}>
      <SectionTitle
        title="Featured Projects"
        description="Selected practice projects focused on interface quality, component systems, and practical frontend architecture."
      />
      <ul className="relative mt-4 space-y-5 before:absolute before:inset-y-3 before:left-3 before:w-px before:bg-line">
        {projects.map((project) => (
          <li key={project.title} className="relative flex items-start gap-3">
            <span className="grid size-6 shrink-0 place-items-center rounded-full bg-topic text-muted">
              <FolderGit2 size={14} aria-hidden="true" />
            </span>
            <div className="min-w-0 flex-1">
              <h3 className="font-semibold">{project.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted">{project.description}</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {project.stack.map((item) => (
                  <li key={item} className="rounded-full bg-topic px-2.5 py-0.5 text-sm">{item}</li>
                ))}
              </ul>
              <div className="mt-3 flex flex-wrap gap-4 text-sm font-medium text-link">
                <a href={project.demoUrl} className="hover:underline" aria-label={`Live demo for ${project.title}`}>Live Demo</a>
                <a href={project.githubUrl} className="hover:underline" aria-label={`${project.title} on GitHub`}>GitHub</a>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
