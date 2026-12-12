import { About } from './components/About'
import { Chrome } from './components/Chrome'
import { Contact, Footer } from './components/Contact'
import { Experience } from './components/Experience'
import { Header } from './components/Header'
import { DisciplineStrip, Hero } from './components/Hero'
import { AskButton, AssistantDrawer, CaseModal, CommandPalette, ResumeModal, TerminalModal, Toasts } from './components/Overlays'
import { Publications } from './components/Publications'
import { Skills } from './components/Skills'
import { Playground } from './components/Playground'
import { Impact, Work } from './components/Work'
import { MotionProvider } from './motion'
import { StudioProvider } from './studio'

export function App() {
  return (
    <MotionProvider>
      <StudioProvider>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Chrome />
        <Header />
        <main id="main">
          <Hero />
          <DisciplineStrip />
          <Work />
          <Playground />
          <Publications />
          <Impact />
          <Experience />
          <About />
          <Skills />
          <Contact />
        </main>
        <Footer />
        <CommandPalette />
        <AssistantDrawer />
        <TerminalModal />
        <ResumeModal />
        <CaseModal />
        <Toasts />
        <AskButton />
      </StudioProvider>
    </MotionProvider>
  )
}
