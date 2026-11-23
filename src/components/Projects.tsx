import { motion } from 'framer-motion'
import { ArrowUpRight, FolderGit2 } from 'lucide-react'
import { projects } from '../data/portfolioData'
import { Reveal, Stagger, StaggerItem } from './Reveal'
import { SectionTitle } from './SectionTitle'

export function Projects() {
  return (
    <section id="projects" className="px-4 py-16 md:px-8 md:py-24">
      <div className="mx-auto w-full max-w-6xl">
        <Reveal>
          <SectionTitle
            overline="Portfolio"
            title="Featured Projects"
            description="Selected practice projects focused on interface quality, component systems, and practical frontend architecture."
          />
        </Reveal>

        <Stagger className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => (
            <StaggerItem key={project.title}>
              <motion.article
                whileHover={{ y: -6 }}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#141421cc]"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-52 w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090911cc] to-transparent" />
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-xl font-medium text-slate-100">{project.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-400">{project.description}</p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.stack.map((stackItem) => (
                      <span
                        key={stackItem}
                        className="rounded-xl border border-white/12 bg-slate-900/80 px-3 py-1.5 text-xs font-medium text-slate-300"
                      >
                        {stackItem}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 flex gap-2">
                    <a
                      href={project.demoUrl}
                      className="inline-flex items-center gap-2 rounded-xl border border-violet-400/35 bg-violet-500/20 px-3 py-2 text-xs font-medium text-violet-100 transition hover:bg-violet-500/30"
                    >
                      <ArrowUpRight size={14} />
                      Live Demo
                    </a>
                    <a
                      href={project.githubUrl}
                      className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-white/5 px-3 py-2 text-xs font-medium text-slate-200 transition hover:bg-white/10"
                    >
                      <FolderGit2 size={14} />
                      GitHub
                    </a>
                  </div>
                </div>
              </motion.article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  )
}
