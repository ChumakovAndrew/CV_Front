import { Download, MapPin } from 'lucide-react'
import { heroBadges } from '../data/portfolioData'
import { Reveal } from './Reveal'

export function Hero() {
  return (
    <section id="hero" className="px-4 pt-24 pb-7 md:px-8 md:pt-28 md:pb-10">
      <Reveal className="mx-auto flex max-w-6xl flex-col gap-6 rounded-lg border border-line bg-canvas p-6 sm:flex-row sm:items-start md:gap-8 md:p-8">
        <img
          src="/profile-main.svg"
          alt=""
          width={128}
          height={128}
          className="size-24 shrink-0 rounded-full border border-line object-cover md:size-32"
        />
        <div>
          <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">Andrew Chumakov</h1>
          <p className="mt-1 text-lg text-muted">Frontend Developer</p>
          <p className="mt-4 leading-relaxed">I build clean, responsive interfaces with React and modern frontend tools.</p>
          <ul className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted">
            <li className="inline-flex items-center gap-2"><MapPin size={16} aria-hidden="true" /> Kyiv, Ukraine</li>
            <li>English: Pre-Intermediate</li>
            <li className="inline-flex items-center gap-2 text-success">
              <span className="size-2 rounded-full bg-success" /> Open to Work
            </li>
          </ul>
          <ul className="mt-4 flex flex-wrap gap-2">
            {heroBadges.map((badge) => (
              <li key={badge} className="rounded-full bg-topic px-3 py-1 text-sm text-link">{badge}</li>
            ))}
          </ul>
          <div className="mt-5 flex flex-wrap gap-3">
            <a href="#projects" className="rounded-md bg-primary px-4 py-2 text-sm font-semibold text-white hover:bg-primary-hover">
              View Projects
            </a>
            <a href="#" className="inline-flex items-center gap-2 rounded-md border border-line bg-panel px-4 py-2 text-sm font-medium hover:bg-control-hover">
              <Download size={16} aria-hidden="true" /> Download CV
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
