import { Download } from 'lucide-react'
import { aboutHighlights, metadata } from '../data/portfolioData'
import { Reveal, Stagger, StaggerItem } from './Reveal'
import { SectionTitle } from './SectionTitle'

export function About() {
  return (
    <section id="about" className="px-4 py-16 md:px-8 md:py-24">
      <div className="mx-auto grid w-full max-w-6xl gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal>
          <article className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur md:p-6">
            <img
              src="/profile-about.svg"
              alt="Profile card illustration"
              className="h-56 w-full rounded-2xl border border-white/10 object-cover md:h-64"
            />

            <a
              href="#"
              className="mt-5 inline-flex items-center gap-2 rounded-xl border border-violet-400/40 bg-violet-500/20 px-4 py-2.5 text-sm font-medium text-violet-100 transition hover:-translate-y-0.5"
            >
              <Download size={16} />
              Download CV
            </a>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {metadata.map((item) => (
                <div key={item.title} className="rounded-xl border border-white/10 bg-slate-900/65 p-3">
                  <p className="text-[11px] uppercase tracking-[0.14em] text-slate-500">{item.title}</p>
                  <p className="mt-1 text-sm font-medium text-slate-200">{item.value}</p>
                </div>
              ))}
            </div>
          </article>
        </Reveal>

        <Reveal delay={0.08}>
          <SectionTitle
            overline="Profile"
            title="About Me"
            description="I'm a frontend developer focused on building responsive, user-friendly applications."
          />

          <Stagger className="mt-8 space-y-3">
            {aboutHighlights.map((item) => (
              <StaggerItem key={item}>
                <div className="flex items-start gap-3 rounded-xl border border-white/8 bg-slate-900/55 p-4">
                  <span className="mt-1 h-2.5 w-2.5 rounded-full bg-violet-400" />
                  <p className="text-sm leading-relaxed text-slate-300 md:text-base">{item}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </Reveal>
      </div>
    </section>
  )
}
