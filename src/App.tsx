import { useEffect, useState } from 'react'
import { isLanguage, LanguageContext, translate, type Language } from './data/localization'
import { About } from './components/About'
import { Updates } from './components/Updates'
import { Hero } from './components/Hero'
import { Navbar } from './components/Navbar'
import { Projects } from './components/Projects'
import { TechStack } from './components/TechStack'

function App() {
  const [language, setLanguage] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem('cv-language')
      if (isLanguage(saved)) return saved
    } catch {
      // The browser may block access to storage.
    }
    return 'uk'
  })
  const [locationHash, setLocationHash] = useState(() => window.location.hash)
  const updatesPage = locationHash === '#updates' || locationHash === '#experience'
  const projectsPage = locationHash === '#projects'
  const page = updatesPage ? 'updates' : projectsPage ? 'projects' : 'profile'
  const activeSection = updatesPage ? '#updates' : locationHash || '#hero'

  useEffect(() => {
    const updateLocation = () => setLocationHash(window.location.hash)
    window.addEventListener('hashchange', updateLocation)
    return () => window.removeEventListener('hashchange', updateLocation)
  }, [])

  useEffect(() => {
    if (!locationHash) return
    const target = document.getElementById(activeSection.slice(1))
    target?.focus({ preventScroll: true })
    target?.scrollIntoView({ block: 'start' })
  }, [activeSection, locationHash])

  useEffect(() => {
    document.documentElement.lang = language
    const name = translate(language, 'Андрій Чумаков')
    document.title = page === 'profile'
      ? `${name} | ${translate(language, 'Фронтенд-розробник')}`
      : `${translate(language, page === 'updates' ? 'Оновлення' : 'Проєкти')} | ${name}`
  }, [language, page])

  function changeLanguage(nextLanguage: Language) {
    setLanguage(nextLanguage)
    try {
      localStorage.setItem('cv-language', nextLanguage)
    } catch {
      // The language still applies to the current page.
    }
  }

  return (
    <LanguageContext.Provider value={language}>
      <div className="cv-shell flex h-dvh flex-col overflow-hidden bg-header text-ink">
        <Navbar activeSection={activeSection} onLanguageChange={changeLanguage} />
        <main
          key={page}
          tabIndex={0}
          className="cv-content mx-2 mb-2 min-h-0 min-w-0 flex-1 overflow-y-auto overscroll-y-contain scroll-pt-4 scroll-smooth rounded-xl border border-line shadow-sm bg-canvas focus-visible:-outline-offset-2 motion-reduce:scroll-auto lg:mr-6 lg:ml-52"
        >
          {page !== 'profile' ? (
            <div className="mx-auto max-w-[69rem] px-4 py-6 sm:px-6">
              {page === 'updates' ? <Updates standalone /> : <Projects standalone />}
            </div>
          ) : (
            <>
              <p className="px-4 pt-3 text-xs font-semibold text-muted">{translate(language, 'Профіль користувача')}</p>
              <div className="mx-auto max-w-[75.9rem] px-4 pb-8 sm:px-6">
                <Hero />
                <div className="grid gap-7 pt-7 lg:grid-cols-[minmax(0,3fr)_minmax(14rem,1fr)]">
                  <div className="min-w-0 space-y-5">
                    <Updates />
                    <Projects />
                    <TechStack />
                  </div>
                  <About />
                </div>
              </div>
            </>
          )}
        </main>
      </div>
    </LanguageContext.Provider>
  )
}

export default App
