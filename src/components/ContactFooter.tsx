import { motion } from 'framer-motion'
import { contactLinks } from '../data/portfolioData'
import { Reveal, Stagger, StaggerItem } from './Reveal'
import { SectionTitle } from './SectionTitle'

export function ContactFooter() {
  return (
    <footer id="contact" className="px-4 py-7 md:px-8 md:py-10">
      <div className="mx-auto w-full max-w-6xl rounded-lg border border-line bg-panel p-6 md:p-10">
        <Reveal>
          <SectionTitle
            centered
            overline="Contact"
            title="Let's Work Together"
            description="I'm open to junior frontend opportunities, freelance, and collaboration."
          />
        </Reveal>

        <Stagger className="mt-8 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {contactLinks.map((item) => {
            const Icon = item.icon
            return (
              <StaggerItem key={item.label}>
                <motion.a
                  whileHover={{ y: -4 }}
                  href={item.href}
                  target={item.href.startsWith('http') ? '_blank' : undefined}
                  rel={item.href.startsWith('http') ? 'noreferrer' : undefined}
                  className="block rounded-md border border-line bg-panel p-4 text-left transition hover:border-line hover:bg-topic"
                >
                  <span className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-md border border-line bg-topic text-link">
                    <Icon size={16} />
                  </span>
                  <p className="text-sm text-muted">{item.label}</p>
                  <p className="mt-1 break-words text-sm font-medium text-ink">{item.value}</p>
                </motion.a>
              </StaggerItem>
            )
          })}
        </Stagger>

        <p className="mt-9 border-t border-line pt-6 text-center text-sm text-muted">
          © 2026 Andrew Chumakov
        </p>
      </div>
    </footer>
  )
}
