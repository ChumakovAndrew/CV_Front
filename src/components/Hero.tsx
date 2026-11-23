import { Download, MapPin } from 'lucide-react'
import { motion } from 'framer-motion'
import { heroBadges } from '../data/portfolioData'
import { Reveal, Stagger, StaggerItem } from './Reveal'

export function Hero() {
  return (
    <section id="hero" className="relative px-4 pt-34 pb-16 md:px-8 md:pb-24">
      <div className="mx-auto grid w-full max-w-6xl gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:items-center">
        <Reveal>
          <p className="mb-4 text-sm uppercase tracking-[0.22em] text-violet-300/85">Frontend Portfolio</p>
          <h1 className="text-balance text-4xl font-semibold tracking-tight text-slate-50 md:text-6xl">
            Andrew Chumakov
          </h1>
          <p className="mt-3 text-xl text-violet-200 md:text-2xl">Frontend Developer</p>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-400 md:text-lg">
            I build clean, responsive interfaces with React and modern frontend tools.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <motion.a
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              href="#projects"
              className="rounded-xl border border-violet-400/35 bg-violet-500/20 px-5 py-3 text-sm font-medium text-violet-50 shadow-[0_12px_35px_-20px_rgba(139,92,246,0.8)]"
            >
              View Projects
            </motion.a>
            <motion.a
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              href="#"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-medium text-slate-100"
            >
              <Download size={16} />
              Download CV
            </motion.a>
          </div>

          <Stagger className="mt-8 flex flex-wrap gap-2.5">
            {heroBadges.map((badge) => (
              <StaggerItem key={badge}>
                <span className="rounded-xl border border-white/12 bg-slate-900/70 px-3 py-1.5 text-xs font-medium text-slate-300">
                  {badge}
                </span>
              </StaggerItem>
            ))}
          </Stagger>
        </Reveal>

        <Reveal delay={0.14}>
          <motion.article
            whileHover={{ y: -4 }}
            className="relative rounded-2xl border border-white/10 bg-gradient-to-b from-slate-900/70 to-slate-950/75 p-4 shadow-[0_35px_80px_-45px_rgba(139,92,246,0.95)] backdrop-blur"
          >
            <img
              src="/profile-main.svg"
              alt="Andrew Chumakov portrait style card"
              className="h-[540px] w-full rounded-2xl border border-white/10 object-cover"
            />

            <div className="absolute right-8 bottom-8 left-8 rounded-2xl border border-white/12 bg-[#0e0e18d8] p-4 backdrop-blur-xl">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                <span className="inline-flex items-center gap-2 text-sm text-slate-300">
                  <MapPin size={15} className="text-violet-300" />
                  Kyiv, Ukraine
                </span>
                <span className="text-sm text-slate-400">English: Pre-Intermediate</span>
                <span className="inline-flex items-center rounded-full border border-emerald-400/30 bg-emerald-500/15 px-3 py-1 text-xs font-medium text-emerald-300">
                  Open to Work
                </span>
              </div>
            </div>
          </motion.article>
        </Reveal>
      </div>
    </section>
  )
}
