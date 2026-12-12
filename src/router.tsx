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
