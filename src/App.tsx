import { lazy, Suspense, useEffect, useState } from 'react'
import { isLanguage, LanguageContext, translate, type Language } from './data/localization'
import { About } from './components/About'
import { Blog } from './components/Blog'
import { readOptional, type Article } from './data/api'
import { useOwnerSession } from './data/useOwnerSession'
import { LoginForm } from './components/admin/LoginForm'
import { Modal } from './components/Modal'
import { useApiContent } from './data/useApiContent'
import { Updates } from './components/Updates'
import { Hero } from './components/Hero'
import { Navbar } from './components/Navbar'
import { Projects } from './components/Projects'

function articleSlug(segment: string) {
  try {
    const slug = decodeURIComponent(segment)
    return /^[a-z0-9-]{1,120}$/.test(slug) ? slug : null
  } catch {
    return null
  }
}

const AdminPage = lazy(() => import('./components/admin/AdminPage'))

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
  const owner = useOwnerSession()
  const [blogRevision, setBlogRevision] = useState(0)
  const [locationHash, setLocationHash] = useState(() => window.location.hash)
  const blogPage = locationHash === '#blog' || locationHash.startsWith('#blog/')
  const blogSlug = locationHash.startsWith('#blog/') ? locationHash.slice('#blog/'.length) || undefined : undefined
  const activeSection = locationHash === '#experience' ? '#updates' : blogPage ? '#blog' : locationHash || '#hero'
  const pages = { '#updates': 'updates', '#projects': 'projects', '#about': 'about', '#blog': 'blog', '#admin': 'admin' } as const
  const page = Object.hasOwn(pages, activeSection) ? pages[activeSection as keyof typeof pages] : 'profile'
  const slug = blogSlug && articleSlug(blogSlug)
  const articleResult = useApiContent<Article>(slug ? `/blog/articles/${slug}?locale=${language}` : null, readOptional, blogRevision)
  const articleStatus = blogSlug && !slug ? 'ready' : articleResult.status
  const article = articleResult.status === 'ready' ? articleResult.data : null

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
    const pageTitles = {
      updates: 'Оновлення',
      projects: 'Проєкти',
      about: 'Про мене',
      blog: blogSlug && articleStatus === 'ready' && !article ? 'Статтю не знайдено' : 'Блог',
    }
    document.title = page === 'profile'
      ? `${name} | ${translate(language, 'Фронтенд-розробник')}`
      : page === 'admin' ? `Керування портфоліо | ${name}`
      : `${article?.title ?? translate(language, pageTitles[page])} | ${name}`
  }, [article, articleStatus, blogSlug, language, page])

  function changeLanguage(nextLanguage: Language) {
    setLanguage(nextLanguage)
    try {
      localStorage.setItem('cv-language', nextLanguage)
    } catch {
      // The language still applies to the current page.
    }
  }

  const blogActions = {
    revision: blogRevision,
    write: owner.writeContent,
    onArticleChange: (saved: Article | null) => {
      if (saved) changeLanguage(saved.contentLocale)
      window.location.hash = saved ? `blog/${encodeURIComponent(saved.slug)}` : 'blog'
      setBlogRevision((revision) => revision + 1)
    },
  }

  return (
    <LanguageContext.Provider value={language}>
      <div className="cv-shell flex h-dvh flex-col overflow-hidden bg-header text-ink">
        <Navbar activeSection={activeSection} onLanguageChange={changeLanguage} signedIn={Boolean(owner.writeContent)} onOwnerAction={owner.writeContent ? owner.signOut : owner.openLogin} />
        {owner.loginOpen && (
          <Modal title={translate(language, 'Вхід власника')} onClose={owner.signOut}>
            <div lang="uk"><LoginForm expired={owner.expired} onLogin={owner.signIn} /></div>
          </Modal>
        )}
        <main
          key={page}
          tabIndex={0}
          className="cv-content mx-2 mb-2 min-h-0 min-w-0 flex-1 overflow-y-auto overscroll-y-contain scroll-pt-4 scroll-smooth rounded-xl border border-line shadow-sm bg-canvas focus-visible:-outline-offset-2 motion-reduce:scroll-auto lg:mr-6 lg:ml-52"
        >
          {page !== 'profile' ? (
            <div className="mx-auto max-w-[69rem] px-4 py-6 sm:px-6">
              {page === 'admin' && <Suspense fallback={<p role="status">Завантаження…</p>}><AdminPage write={owner.writeContent} onLogin={owner.openLogin} /></Suspense>}
              {page === 'updates' && <Updates standalone />}
              {page === 'projects' && <Projects standalone />}
              {page === 'about' && <About standalone write={owner.writeContent} />}
              {page === 'blog' && (blogSlug
                ? <Blog {...blogActions} article={article} status={articleStatus} articleRequested />
                : <Blog {...blogActions} articleRequested={false} />)}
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
