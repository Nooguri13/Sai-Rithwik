import { useEffect } from 'react'
import { About } from './components/About'
import { Chrome } from './components/Chrome'
import { Contact, Footer } from './components/Contact'
import { Experience } from './components/Experience'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Home } from './components/Home'
import { AskButton, AssistantDrawer, CaseModal, CommandPalette, ResumeModal, TerminalModal, Toasts } from './components/Overlays'
import { PageIntro } from './components/PageIntro'
import { Honors, Publications } from './components/Publications'
import { Skills } from './components/Skills'
import { Playground } from './components/Playground'
import { Impact, Work } from './components/Work'
import { MotionProvider } from './motion'
import { RouteProvider, useRoute } from './router'
import { StudioProvider, useStudio } from './studio'

function ProjectRouteGuard() {
  const route = useRoute()
  const { setProjectId } = useStudio()
  useEffect(() => {
    if (route !== 'projects') setProjectId(null)
  }, [route, setProjectId])
  return null
}

function Pages() {
  const route = useRoute()
  return (
    <main id="main" tabIndex={-1}>
      {route === 'home' && (
        <>
          <Hero />
          <Home />
        </>
      )}
      {route === 'projects' && (
        <>
          <PageIntro
            eyebrow="PROJECTS"
            title={
              <>
                Built with curiosity.
                <br />
                <span>Backed by purpose.</span>
              </>
            }
            lede="Filter the work, open a case study, or launch the live county atlas. GitHub stats sit at the bottom of the page."
          />
          <Work />
          <Impact part="github" />
        </>
      )}
      {route === 'research' && (
        <>
          <PageIntro
            eyebrow="RESEARCH & BOOK"
            title={
              <>
                Papers, a book,
                <br />
                <span>and public writing.</span>
              </>
            }
            lede="The practitioner’s book, two IJSRET papers with DOIs, the UNF Spinnaker op-ed, and LinkedIn writing. Each card links to its source."
          />
          <Publications />
        </>
      )}
      {route === 'experience' && (
        <>
          <PageIntro
            eyebrow="EXPERIENCE & SKILLS"
            title={
              <>
                Real problems.
                <br />
                <span>Hands-on experience.</span>
              </>
            }
            lede="FL-DSSG with Dr. Karthikeyan Umapathy, UNF research, the M.S. from the University of North Florida, honors, and a searchable credential shelf."
          />
          <Experience />
          <Honors />
          <About />
          <Skills />
        </>
      )}
      {route === 'lab' && (
        <>
          <PageIntro
            eyebrow="ML LAB"
            title={
              <>
                Try the idea,
                <br />
                <span>not just the write-up.</span>
              </>
            }
            lede="A vector vs. vectorless retrieval sketch, and a fraud-detection threshold sandbox inspired by the 2025 IJSRET paper. Illustrative, not a benchmark."
          />
          <Playground />
        </>
      )}
      {route === 'contact' && <Contact />}
    </main>
  )
}

export function App() {
  return (
    <MotionProvider>
      <StudioProvider>
        <RouteProvider>
          <a className="skip" href="#main">
            Skip to content
          </a>
          <Chrome />
          <Header />
          <ProjectRouteGuard />
          <Pages />
          <Footer />
          <CommandPalette />
          <AssistantDrawer />
          <TerminalModal />
          <ResumeModal />
          <CaseModal />
          <Toasts />
          <AskButton />
        </RouteProvider>
      </StudioProvider>
    </MotionProvider>
  )
}
