import { isLanguage, languageOptions, useLanguage, type Language } from '../data/localization'
import { Code2, Menu, Moon, Sun, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { navLinks } from '../data/portfolioData'

const sections = [
  { label: 'Андрій Чумаков', href: '#hero', icon: null },
  ...navLinks,
]

export function Navbar({ onLanguageChange }: { onLanguageChange: (language: Language) => void }) {
  const { language, t } = useLanguage()
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState(() => window.location.hash || '#hero')
  const [theme, setTheme] = useState(() =>
    document.documentElement.dataset.theme === 'light' ? 'light' : 'dark',
  )
  const menuButton = useRef<HTMLButtonElement>(null)
  const nextTheme = theme === 'dark' ? 'light' : 'dark'
  const themeLabel = t(nextTheme === 'light' ? 'Увімкнути світлу тему' : 'Увімкнути темну тему')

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
      className="relative z-30 shrink-0 bg-header print:hidden"
      onKeyDown={(event) => {
        if (event.key === 'Escape' && menuOpen) {
          setMenuOpen(false)
          menuButton.current?.focus()
        }
      }}
    >
      <a href="#hero" className="sr-only focus:not-sr-only focus:absolute focus:z-40 focus:bg-canvas focus:px-4 focus:py-2">
        {t('Перейти до вмісту')}
      </a>
      <div className="flex h-12 items-center justify-between gap-3 px-3">
        <a href="#hero" aria-label={t('Андрій Чумаков')} className="inline-flex min-w-0 items-center gap-3 text-sm font-semibold" onClick={() => setMenuOpen(false)}>
          <span className="grid size-7 place-items-center rounded-lg bg-brand text-white" aria-hidden="true">
            <Code2 size={19} />
          </span>
          <span className="hidden sm:inline">{t('Андрій Чумаков')}</span>
        </a>
        <div className="flex items-center gap-2">
          <select
            aria-label={t('Мова')}
            value={language}
            onChange={(event) => {
              if (isLanguage(event.target.value)) onLanguageChange(event.target.value)
            }}
            className="min-h-9 max-w-28 rounded-md border border-line bg-canvas px-1.5 text-sm text-ink sm:max-w-none sm:px-2"
          >
            {languageOptions.map(({ code, label }) => <option key={code} value={code} lang={code}>{label}</option>)}
          </select>
          <button
            type="button"
            onClick={toggleTheme}
            className="cv-button size-9 justify-center p-0"
            aria-label={themeLabel}
            title={themeLabel}
          >
            {theme === 'dark' ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
          </button>
          <button
            ref={menuButton}
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="cv-button size-9 justify-center p-0 lg:hidden"
            aria-label={t(menuOpen ? 'Закрити меню' : 'Відкрити меню')}
            aria-controls="section-navigation"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
        </div>
      </div>

      <nav
        id="section-navigation"
        aria-label={t('Розділи портфоліо')}
        className={`${menuOpen ? 'block' : 'hidden'} absolute inset-x-0 top-full max-h-[calc(100dvh-3rem)] overflow-y-auto overscroll-y-contain border-y border-line bg-header px-2 py-3 lg:fixed lg:top-12 lg:right-auto lg:bottom-0 lg:block lg:w-52 lg:border-0`}
      >
        <p className="px-2 pb-2 text-sm font-semibold">{t('Профіль')}</p>
        <ul className="space-y-px">
          {sections.map(({ label, href, icon: Icon }) => (
            <li key={href}>
              <a
                href={href}
                onClick={() => setMenuOpen(false)}
                aria-current={(activeSection === href || (activeSection === '#experience' && href === '#updates')) ? 'location' : undefined}
                className="relative flex min-h-[30px] items-center gap-2 rounded-lg px-2 text-sm text-muted hover:bg-control-hover hover:text-ink focus-visible:bg-control-hover aria-[current=location]:bg-control-hover aria-[current=location]:font-semibold aria-[current=location]:text-ink aria-[current=location]:before:absolute aria-[current=location]:before:inset-y-1 aria-[current=location]:before:-left-2 aria-[current=location]:before:w-0.5 aria-[current=location]:before:rounded-full aria-[current=location]:before:bg-brand"
              >
                <span className="grid size-6 shrink-0 place-items-center" aria-hidden="true">
                  {Icon
                    ? <Icon size={16} />
                    : <img src="/profile-main.svg" alt="" width={24} height={24} className="size-6 rounded-full object-cover" />}
                </span>
                {t(label)}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
