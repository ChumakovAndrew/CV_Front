import { motion } from 'framer-motion'
import { techCards } from '../data/portfolioData'
import { Reveal, Stagger, StaggerItem } from './Reveal'
import { SectionTitle } from './SectionTitle'

export function TechStack() {
  return (
    <section id="skills" className="px-4 py-16 md:px-8 md:py-24">
      <div className="mx-auto w-full max-w-6xl">
        <Reveal>
          <SectionTitle
            overline="Toolkit"
            title="Tech Stack"
            description="Core frontend technologies, current learning focus, and supporting tools I use in everyday projects."
          />
        </Reveal>

        <Stagger className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {techCards.map((card) => {
            const Icon = card.icon
            return (
              <StaggerItem key={card.title}>
                <motion.article
                  whileHover={{ y: -6 }}
                  className="group relative rounded-2xl border border-white/10 bg-[#151523cc] p-5 shadow-[0_25px_65px_-45px_rgba(139,92,246,0.9)]"
                >
                  <div className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-violet-500/0 to-violet-400/0 opacity-0 transition duration-300 group-hover:from-violet-500/10 group-hover:to-violet-300/5 group-hover:opacity-100" />

                  <div className="relative">
                    <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-violet-400/35 bg-violet-500/15 text-violet-200">
                      <Icon size={18} />
                    </div>
                    <h3 className="text-xl font-medium text-slate-100">{card.title}</h3>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {card.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-xl border border-white/12 bg-slate-900/75 px-3 py-1.5 text-xs font-medium text-slate-300"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.article>
              </StaggerItem>
            )
          })}
        </Stagger>
      </div>
    </section>
  )
}
