import { motion } from 'framer-motion'
import { About } from './components/About'
import { ContactFooter } from './components/ContactFooter'
import { Hero } from './components/Hero'
import { Navbar } from './components/Navbar'
import { Projects } from './components/Projects'
import { TechStack } from './components/TechStack'

function App() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#0B0B12] text-slate-100">
      <div className="pointer-events-none absolute top-[-220px] left-1/2 h-[620px] w-[820px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,_rgba(139,92,246,0.26)_0%,_rgba(139,92,246,0.08)_40%,_transparent_72%)] blur-3xl" />
      <div className="pointer-events-none absolute right-[-260px] bottom-[-200px] h-[540px] w-[540px] rounded-full bg-violet-500/10 blur-3xl" />

      <Navbar />

      <motion.main
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: 'easeOut' }}
        className="relative z-10"
      >
        <Hero />
        <About />
        <TechStack />
        <Projects />
        <ContactFooter />
      </motion.main>
    </div>
  )
}

export default App
