import { About } from './components/About'
import { Contact, Footer } from './components/Contact'
import { Experience } from './components/Experience'
import { Header } from './components/Header'
import { DisciplineStrip, Hero } from './components/Hero'
import { Skills } from './components/Skills'
import { Impact, Work } from './components/Work'
import { MotionProvider } from './motion'

export function App() {
  return (
    <MotionProvider>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <DisciplineStrip />
        <Work />
        <Impact />
        <Experience />
        <About />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </MotionProvider>
  )
}
