import { motion } from 'framer-motion'
import { About } from './components/About'
import { ContactFooter } from './components/ContactFooter'
import { Hero } from './components/Hero'
import { Navbar } from './components/Navbar'
import { Projects } from './components/Projects'
import { TechStack } from './components/TechStack'

function App() {
  return (
    <div className="min-h-screen bg-canvas text-ink">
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
