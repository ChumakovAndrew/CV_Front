import { BriefcaseBusiness, Download, GitBranch, Menu, Moon, Send, Sun, X } from 'lucide-react'
import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { navLinks } from '../data/portfolioData'

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [theme, setTheme] = useState(() =>
    document.documentElement.dataset.theme === 'light' ? 'light' : 'dark',
  )
  const nextTheme = theme === 'dark' ? 'light' : 'dark'

  function toggleTheme() {
    document.documentElement.dataset.theme = nextTheme
    setTheme(nextTheme)
    try {
      localStorage.setItem('cv-theme', nextTheme)
    } catch {
      // The current page still uses the selected theme.
    }
  }

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-header">
      <nav aria-label="Main navigation" className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-4 py-3 md:px-8">
        <a href="#hero" className="flex items-center gap-3" aria-label="Go to top">
          <span className="grid h-10 w-10 place-items-center rounded-md border border-line bg-panel text-sm font-semibold text-ink">
            AC
          </span>
          <span className="hidden text-sm font-medium text-muted md:inline">Andrew Chumakov</span>
        </a>

        <ul className="hidden items-center gap-5 lg:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm font-medium text-muted transition-colors duration-200 hover:text-link"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <div className="hidden items-center gap-2 lg:flex">
            <a
              href="https://github.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="rounded-md border border-line bg-panel p-2.5 text-muted transition hover:-translate-y-0.5 hover:text-link"
            >
              <GitBranch size={18} />
            </a>
            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="rounded-md border border-line bg-panel p-2.5 text-muted transition hover:-translate-y-0.5 hover:text-link"
            >
              <BriefcaseBusiness size={18} />
            </a>
            <a
              href="https://t.me/andrew_chumakov"
              target="_blank"
              rel="noreferrer"
              aria-label="Telegram"
              className="rounded-md border border-line bg-panel p-2.5 text-muted transition hover:-translate-y-0.5 hover:text-link"
            >
              <Send size={18} />
            </a>
            <a
              href="#"
              className="inline-flex items-center gap-2 rounded-md border border-line bg-panel px-4 py-2.5 text-sm font-medium text-ink transition hover:bg-control-hover"
            >
              <Download size={16} />
              Download CV
            </a>
          </div>
          <button
            type="button"
            onClick={toggleTheme}
            className="inline-grid size-10 shrink-0 place-items-center rounded-md border border-line bg-panel text-ink hover:bg-control-hover"
            aria-label={`Switch to ${nextTheme} theme`}
            title={`Switch to ${nextTheme} theme`}
          >
            {theme === 'dark' ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
          </button>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="rounded-md border border-line bg-panel p-2 text-ink lg:hidden"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {menuOpen ? (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-auto max-h-[calc(100dvh-4rem)] w-full max-w-6xl overflow-y-auto border-t border-line bg-header p-4 lg:hidden"
        >
          <ul className="space-y-2">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="block rounded-md border border-transparent px-4 py-3 text-sm text-muted transition hover:border-line hover:bg-topic hover:text-link"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#"
            className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-md border border-line bg-panel px-4 py-3 text-sm font-medium text-ink hover:bg-control-hover"
          >
            <Download size={16} />
            Download CV
          </a>
        </motion.div>
      ) : null}
    </header>
  )
}
