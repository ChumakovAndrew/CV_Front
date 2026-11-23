import { About } from './components/About'
import { ContactFooter } from './components/ContactFooter'
import { Hero } from './components/Hero'
import { Navbar } from './components/Navbar'
import { Projects } from './components/Projects'
import { TechStack } from './components/TechStack'

function App() {
  return (
    <div className="flex h-dvh flex-col overflow-hidden bg-header text-ink">
      <Navbar />
      <main
        tabIndex={0}
        className="mx-2 mb-2 min-h-0 min-w-0 flex-1 overflow-y-auto overscroll-y-contain scroll-pt-4 scroll-smooth rounded-xl border border-line shadow-sm bg-canvas focus-visible:-outline-offset-2 motion-reduce:scroll-auto lg:mr-6 lg:ml-52"
      >
        <p className="px-4 pt-3 text-xs font-semibold text-muted">User profile</p>
        <div className="mx-auto max-w-[69rem] px-4 pb-8 sm:px-6">
          <Hero />
          <div className="grid gap-7 pt-7 lg:grid-cols-[minmax(0,3fr)_minmax(12rem,1fr)]">
            <div className="min-w-0 space-y-5">
              <TechStack />
              <Projects />
            </div>
            <div className="min-w-0 space-y-5">
              <About />
              <ContactFooter />
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default App
