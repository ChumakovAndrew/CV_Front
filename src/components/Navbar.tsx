import { useLanguage, type Language } from '../data/localization'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { useRef, useState } from 'react'
import { navLinks } from '../data/portfolioData'

const sections = [
  { label: 'Андрій Чумаков', href: '#hero', icon: null },
  ...navLinks,
]

type NavbarProps = {
  contentHref?: string
  photoSrc: string
  signedIn: boolean
  onOwnerAction: () => void
  activeSection: string
  onLanguageChange: (language: Language) => void
}

export function Navbar({ contentHref, photoSrc, activeSection, onLanguageChange, signedIn, onOwnerAction }: NavbarProps) {
  const { language, t } = useLanguage()
  const [menuOpen, setMenuOpen] = useState(false)
  const [theme, setTheme] = useState(() =>
    document.documentElement.dataset.theme === 'light' ? 'light' : 'dark',
  )
  const menuButton = useRef<HTMLButtonElement>(null)
  const languageLabel = t(language === 'uk' ? 'Перемкнути на англійську' : 'Перемкнути на українську')
  const nextTheme = theme === 'dark' ? 'light' : 'dark'
  const themeLabel = t(nextTheme === 'light' ? 'Увімкнути світлу тему' : 'Увімкнути темну тему')
  const contentLink = ['#updates', '#projects', '#about', '#blog'].includes(activeSection) ? activeSection : '#hero'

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
      className="relative z-30 shrink-0 print:hidden"
      onKeyDown={(event) => {
        if (event.key === 'Escape' && menuOpen) {
          setMenuOpen(false)
          menuButton.current?.focus()
        }
      }}
    >
      <a href={contentHref ?? contentLink} className="sr-only focus:not-sr-only focus:absolute focus:z-40 focus:bg-canvas focus:px-4 focus:py-2">
        {t('Перейти до вмісту')}
      </a>
      <div className="flex h-12 items-center justify-end px-3">
        <div className="flex items-center gap-1">
          <button type="button" className="cv-button min-h-8 px-2 text-sm" onClick={onOwnerAction}>
            {t(signedIn ? 'Вийти' : 'Увійти')}
          </button>
          <button
            type="button"
            onClick={() => onLanguageChange(language === 'uk' ? 'en' : 'uk')}
            className="grid size-8 cursor-pointer place-items-center rounded-md text-sm font-medium text-ink hover:bg-control-hover"
            aria-label={languageLabel}
            title={languageLabel}
          >
            {language === 'uk' ? 'EN' : 'UA'}
          </button>
          <button
            type="button"
            onClick={toggleTheme}
            className="grid size-8 cursor-pointer place-items-center rounded-md text-ink hover:bg-control-hover"
            aria-label={themeLabel}
            title={themeLabel}
          >
            {theme === 'dark' ? <Sun size={16} aria-hidden="true" /> : <Moon size={16} aria-hidden="true" />}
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
                aria-current={activeSection === href ? 'location' : undefined}
                className="relative flex min-h-[30px] items-center gap-2 rounded-lg px-2 text-sm text-muted hover:bg-control-hover hover:text-ink focus-visible:bg-control-hover aria-[current=location]:bg-control-hover aria-[current=location]:font-semibold aria-[current=location]:text-ink aria-[current=location]:before:absolute aria-[current=location]:before:inset-y-1 aria-[current=location]:before:-left-2 aria-[current=location]:before:w-0.5 aria-[current=location]:before:rounded-full aria-[current=location]:before:bg-brand"
              >
                <span className="grid size-6 shrink-0 place-items-center" aria-hidden="true">
                  {Icon
                    ? <Icon size={16} />
                    : <img src={photoSrc} alt="" width={24} height={24} className="size-6 rounded-full object-cover" />}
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
