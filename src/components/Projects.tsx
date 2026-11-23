import { BookOpen, FolderGit2 } from 'lucide-react'
import { projects } from '../data/portfolioData'
import { Reveal, Stagger, StaggerItem } from './Reveal'
import { SectionTitle } from './SectionTitle'

export function Projects() {
  return (
    <section id="projects" className="px-4 py-7 md:px-8 md:py-10">
      <div className="mx-auto w-full max-w-6xl">
        <Reveal>
          <SectionTitle
            title="Featured Projects"
            description="Selected practice projects focused on interface quality, component systems, and practical frontend architecture."
          />
        </Reveal>
        <Stagger className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <StaggerItem key={project.title}>
              <article className="flex h-full flex-col rounded-lg border border-line bg-canvas p-5">
                <h3 className="flex items-start gap-2 font-semibold">
                  <BookOpen size={17} aria-hidden="true" className="mt-1 shrink-0 text-muted" />
                  <span className="text-link">{project.title}</span>
                </h3>
                <p className="mt-3 mb-4 text-sm leading-relaxed text-muted">{project.description}</p>
                <ul className="mt-auto flex flex-wrap gap-2">
                  {project.stack.map((item) => (
                    <li key={item} className="rounded-full bg-topic px-3 py-1 text-sm text-link">{item}</li>
                  ))}
                </ul>
                <div className="mt-4 flex flex-wrap gap-4 border-t border-line pt-3 text-sm">
                  <a href={project.demoUrl} className="text-link hover:underline">Live Demo</a>
                  <a href={project.githubUrl} className="inline-flex items-center gap-1.5 text-muted hover:text-link hover:underline">
                    <FolderGit2 size={15} aria-hidden="true" /> GitHub
                  </a>
                </div>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  )
}
