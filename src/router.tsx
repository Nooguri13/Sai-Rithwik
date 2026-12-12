import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'

export type Route = 'home' | 'projects' | 'research' | 'experience' | 'lab' | 'contact'

const titles: Record<Route, string> = {
  home: 'Sai Rithwik Nooguri · AI Engineer & Data Scientist',
  projects: 'Projects · Sai Rithwik Nooguri',
  research: 'Research & Book · Sai Rithwik Nooguri',
  experience: 'Experience & Skills · Sai Rithwik Nooguri',
  lab: 'ML Lab · Sai Rithwik Nooguri',
  contact: 'Contact · Sai Rithwik Nooguri',
}

const descriptions: Record<Route, string> = {
  home: 'Sai Rithwik Nooguri, AI Engineer and Data Scientist in Jacksonville, FL. M.S. Data Science at the University of North Florida, FL-DSSG #AI4DSSG-006 with Dr. Karthikeyan Umapathy, and author of The Practitioner’s Book of Advanced AI and Machine Learning Models.',
  projects: 'Projects by Sai Rithwik Nooguri: FL-DSSG Jacksonville benchmarking, the UNF JAX Rental Housing pipeline, credit-card fraud detection, churn modeling, and a document RAG platform.',
  research: 'Research by Sai Rithwik Nooguri: two IJSRET papers with DOIs, The Practitioner’s Book of Advanced AI and Machine Learning Models (ISBN 979-8185815533), and a UNF Spinnaker op-ed.',
  experience: 'Experience of Sai Rithwik Nooguri: UNF JAX Rental Housing GRA, FL-DSSG with Dr. Karthikeyan Umapathy, UNF HIAC Honorary Member, and an M.S. in Data Science from the University of North Florida.',
  lab: 'ML Lab by Sai Rithwik Nooguri: an in-browser sketch of vector and vectorless retrieval, and a fraud-detection threshold sandbox inspired by his 2025 IJSRET paper.',
  contact: 'Contact Sai Rithwik Nooguri, AI Engineer and Data Scientist. Email rithwiknuguri13@gmail.com, call +1 (904) 535-9707, or use the permanent enquiry form.',
}

function setDescription(content: string) {
  let meta = document.querySelector('meta[name="description"]')
  if (!meta) {
    meta = document.createElement('meta')
    meta.setAttribute('name', 'description')
    document.head.appendChild(meta)
  }
  meta.setAttribute('content', content)
}

const legacy: Record<string, Route> = {
  home: 'home',
  work: 'projects',
  projects: 'projects',
  writing: 'research',
  publications: 'research',
  research: 'research',
  honors: 'experience',
  about: 'experience',
  skills: 'experience',
  education: 'experience',
  experience: 'experience',
  lab: 'lab',
  contact: 'contact',
}

export function pathFor(route: Route) {
  return route === 'home' ? '#/' : `#/${route}`
}

export function parseRoute(hash: string): Route {
  const raw = hash.replace(/^#/, '').trim()
  const path = raw.startsWith('/') ? raw : `/${raw}`
  const segment = path.split('/').filter(Boolean)[0] ?? ''
  if (!segment) return 'home'
  return legacy[segment] ?? 'home'
}

const RouteContext = createContext<Route>('home')

export function useRoute() {
  return useContext(RouteContext)
}

export function RouteProvider({ children }: { children: ReactNode }) {
  const [route, setRoute] = useState<Route>(() => parseRoute(window.location.hash))

  useEffect(() => {
    const canonical = pathFor(parseRoute(window.location.hash))
    if (window.location.hash !== canonical) history.replaceState(null, '', canonical)

    function onHash() {
      const next = parseRoute(window.location.hash)
      const nextHash = pathFor(next)
      if (window.location.hash !== nextHash) history.replaceState(null, '', nextHash)
      setRoute(next)
      window.scrollTo({ top: 0, behavior: 'smooth' })
      document.getElementById('main')?.focus({ preventScroll: true })
    }

    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  useEffect(() => {
    document.title = titles[route]
    setDescription(descriptions[route])
  }, [route])

  return <RouteContext.Provider value={route}>{children}</RouteContext.Provider>
}

export function RouteLink({
  to,
  className,
  children,
  onClick,
}: {
  to: Route
  className?: string
  children: ReactNode
  onClick?: () => void
}) {
  const route = useRoute()
  return (
    <a
      href={pathFor(to)}
      className={className}
      aria-current={route === to ? 'page' : undefined}
      onClick={() => {
        onClick?.()
        if (route === to) window.scrollTo({ top: 0, behavior: 'smooth' })
      }}
    >
      {children}
    </a>
  )
}
