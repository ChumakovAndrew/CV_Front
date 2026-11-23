import { motion } from 'framer-motion'
import { techCards } from '../data/portfolioData'
import { Reveal, Stagger, StaggerItem } from './Reveal'
import { SectionTitle } from './SectionTitle'

export function TechStack() {
  return (
    <section id="skills" className="px-4 py-7 md:px-8 md:py-10">
      <div className="mx-auto w-full max-w-6xl">
        <Reveal>
          <SectionTitle
            overline="Toolkit"
            title="Tech Stack"
            description="Core frontend technologies, current learning focus, and supporting tools I use in everyday projects."
          />
        </Reveal>

        <Stagger className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {techCards.map((card) => {
            const Icon = card.icon
            return (
              <StaggerItem key={card.title}>
                <motion.article
                  whileHover={{ y: -6 }}
                  className="rounded-lg border border-line bg-panel p-5"
                >

                  <div className="relative">
                    <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-md border border-line bg-topic text-link">
                      <Icon size={18} />
                    </div>
                    <h3 className="text-xl font-medium text-ink">{card.title}</h3>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {card.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-md border border-line bg-panel px-3 py-1.5 text-xs font-medium text-muted"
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
