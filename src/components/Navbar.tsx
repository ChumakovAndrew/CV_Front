import { BriefcaseBusiness, Download, GitBranch, Menu, Send, X } from 'lucide-react'
import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { navLinks } from '../data/portfolioData'

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)

    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 md:px-8">
      <nav
        className={[
          'mx-auto flex w-full max-w-6xl items-center justify-between rounded-2xl border px-4 py-3 transition-all md:px-6',
          scrolled
            ? 'border-white/15 bg-[#10101acc]/95 shadow-[0_20px_80px_-35px_rgba(139,92,246,0.55)] backdrop-blur-xl'
            : 'border-white/10 bg-[#12121ca8] backdrop-blur-lg',
        ].join(' ')}
      >
        <a href="#hero" className="flex items-center gap-3" aria-label="Go to top">
          <span className="grid h-10 w-10 place-items-center rounded-xl border border-white/15 bg-gradient-to-br from-violet-500/35 to-indigo-500/25 text-sm font-semibold text-slate-50">
            AC
          </span>
          <span className="hidden text-sm font-medium text-slate-300 md:inline">Andrew Chumakov</span>
        </a>

        <ul className="hidden items-center gap-7 md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm font-medium text-slate-300 transition-colors duration-200 hover:text-violet-300"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href="https://github.com/"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="rounded-xl border border-white/10 bg-white/5 p-2.5 text-slate-300 transition hover:-translate-y-0.5 hover:border-violet-400/40 hover:text-violet-300"
          >
            <GitBranch size={18} />
          </a>
          <a
            href="https://www.linkedin.com/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="rounded-xl border border-white/10 bg-white/5 p-2.5 text-slate-300 transition hover:-translate-y-0.5 hover:border-violet-400/40 hover:text-violet-300"
          >
            <BriefcaseBusiness size={18} />
          </a>
          <a
            href="https://t.me/andrew_chumakov"
            target="_blank"
            rel="noreferrer"
            aria-label="Telegram"
            className="rounded-xl border border-white/10 bg-white/5 p-2.5 text-slate-300 transition hover:-translate-y-0.5 hover:border-violet-400/40 hover:text-violet-300"
          >
            <Send size={18} />
          </a>
          <a
            href="#"
            className="inline-flex items-center gap-2 rounded-xl border border-violet-400/40 bg-violet-500/20 px-4 py-2.5 text-sm font-medium text-violet-100 transition hover:-translate-y-0.5 hover:bg-violet-500/30"
          >
            <Download size={16} />
            Download CV
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="rounded-xl border border-white/10 bg-white/5 p-2 text-slate-100 md:hidden"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {menuOpen ? (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-auto mt-3 w-full max-w-6xl rounded-2xl border border-white/10 bg-[#12121cf0] p-4 backdrop-blur-xl md:hidden"
        >
          <ul className="space-y-2">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="block rounded-xl border border-transparent px-4 py-3 text-sm text-slate-300 transition hover:border-violet-400/35 hover:bg-violet-500/10 hover:text-violet-200"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#"
            className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-violet-400/40 bg-violet-500/20 px-4 py-3 text-sm font-medium text-violet-100"
          >
            <Download size={16} />
            Download CV
          </a>
        </motion.div>
      ) : null}
    </header>
  )
}
