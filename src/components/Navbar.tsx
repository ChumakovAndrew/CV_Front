import { Code2, UserRound, Menu, Moon, Sun, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { navLinks } from '../data/portfolioData'

const sections = [
  { label: 'Andrew Chumakov', href: '#hero', icon: UserRound },
  ...navLinks,
]

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState(() => window.location.hash || '#hero')
  const [theme, setTheme] = useState(() =>
    document.documentElement.dataset.theme === 'light' ? 'light' : 'dark',
  )
  const menuButton = useRef<HTMLButtonElement>(null)
  const nextTheme = theme === 'dark' ? 'light' : 'dark'

  useEffect(() => {
    const updateSection = () => setActiveSection(window.location.hash || '#hero')
    window.addEventListener('hashchange', updateSection)
    return () => window.removeEventListener('hashchange', updateSection)
  }, [])

  function toggleTheme() {
    document.documentElement.dataset.theme = nextTheme
    setTheme(nextTheme)
    try {
      localStorage.setItem('cv-theme', nextTheme)
    } catch {
      // The current page still uses the selected theme.
    }
  }

  return (
    <header
      className="relative z-30 shrink-0 bg-header"
      onKeyDown={(event) => {
        if (event.key === 'Escape' && menuOpen) {
          setMenuOpen(false)
          menuButton.current?.focus()
        }
      }}
    >
      <a href="#hero" className="sr-only focus:not-sr-only focus:absolute focus:z-40 focus:bg-canvas focus:px-4 focus:py-2">
        Skip to content
      </a>
      <div className="flex h-12 items-center justify-between gap-3 px-3">
        <a href="#hero" className="inline-flex items-center gap-3 text-sm font-semibold" onClick={() => setMenuOpen(false)}>
          <span className="grid size-7 place-items-center rounded-lg bg-brand text-white" aria-hidden="true">
            <Code2 size={19} />
          </span>
          Andrew Chumakov
        </a>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            className="cv-button size-9 justify-center p-0"
            aria-label={`Switch to ${nextTheme} theme`}
            title={`Switch to ${nextTheme} theme`}
          >
            {theme === 'dark' ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
          </button>
          <button
            ref={menuButton}
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="cv-button size-9 justify-center p-0 lg:hidden"
            aria-label="Toggle menu"
            aria-controls="section-navigation"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
        </div>
      </div>

      <nav
        id="section-navigation"
        aria-label="Portfolio sections"
        className={`${menuOpen ? 'block' : 'hidden'} absolute inset-x-0 top-full max-h-[calc(100dvh-3rem)] overflow-y-auto overscroll-y-contain border-y border-line bg-header px-3 py-3 lg:fixed lg:top-12 lg:right-auto lg:bottom-0 lg:block lg:w-52 lg:border-0 lg:py-3`}
      >
        <p className="px-2 pb-2 text-xs font-semibold text-muted">Profile</p>
        <ul className="space-y-0.5">
          {sections.map(({ label, href, icon: Icon }) => (
            <li key={href}>
              <a
                href={href}
                onClick={() => setMenuOpen(false)}
                aria-current={activeSection === href ? 'location' : undefined}
                className="flex min-h-8 items-center gap-2 rounded-md border-l-2 border-transparent px-2 text-sm font-medium hover:bg-topic focus-visible:bg-topic aria-[current=location]:border-brand aria-[current=location]:bg-control-hover aria-[current=location]:font-semibold"
              >
                <Icon size={17} aria-hidden="true" className="text-muted" />
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
