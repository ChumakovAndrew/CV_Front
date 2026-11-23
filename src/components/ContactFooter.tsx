import { motion } from 'framer-motion'
import { contactLinks } from '../data/portfolioData'
import { Reveal, Stagger, StaggerItem } from './Reveal'
import { SectionTitle } from './SectionTitle'

export function ContactFooter() {
  return (
    <footer id="contact" className="px-4 pt-16 pb-8 md:px-8 md:pt-24 md:pb-10">
      <div className="mx-auto w-full max-w-6xl rounded-2xl border border-white/10 bg-gradient-to-b from-[#161625] to-[#11111d] p-6 md:p-10">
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
                  className="block rounded-xl border border-white/10 bg-slate-900/65 p-4 text-left transition hover:border-violet-400/35 hover:bg-violet-500/10"
                >
                  <span className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-xl border border-violet-400/35 bg-violet-500/20 text-violet-200">
                    <Icon size={16} />
                  </span>
                  <p className="text-sm text-slate-500">{item.label}</p>
                  <p className="mt-1 text-sm font-medium text-slate-200">{item.value}</p>
                </motion.a>
              </StaggerItem>
            )
          })}
        </Stagger>

        <p className="mt-9 border-t border-white/10 pt-6 text-center text-sm text-slate-500">
          © 2026 Andrew Chumakov
        </p>
      </div>
    </footer>
  )
}
