import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'

export type SceneMode = 'globe' | 'constellation' | 'terrain'

export const sceneModes: { id: SceneMode; label: string }[] = [
  { id: 'globe', label: 'Neural Globe' },
  { id: 'constellation', label: 'Data Constellation' },
  { id: 'terrain', label: 'Wave Terrain' },
]

export type GithubInfo = {
  repos: number
  followers: number
  languages: string[]
  top: { name: string; stars: number; url: string }[]
  live: boolean
}

const fallbackGithub: GithubInfo = {
  repos: 23,
  followers: 2,
  languages: ['Python', 'TypeScript'],
  top: [
    { name: 'ai-engineering-studio', stars: 0, url: 'https://github.com/Nooguri13/ai-engineering-studio' },
    { name: 'us-county-atlas', stars: 0, url: 'https://github.com/Nooguri13/us-county-atlas' },
    { name: 'ml-eval-bench', stars: 0, url: 'https://github.com/Nooguri13/ml-eval-bench' },
    { name: 'adaptive-credit-card-fraud-detection', stars: 0, url: 'https://github.com/Nooguri13/adaptive-credit-card-fraud-detection' },
  ],
  live: false,
}

type StudioValue = {
  mode: SceneMode
  setMode: (mode: SceneMode) => void
  speed: number
  setSpeed: (value: number) => void
  density: number
  setDensity: (value: number) => void
  palette: boolean
  setPalette: (open: boolean) => void
  assistant: boolean
  setAssistant: (open: boolean) => void
  terminal: boolean
  setTerminal: (open: boolean) => void
  resume: boolean
  setResume: (open: boolean) => void
  projectId: string | null
  setProjectId: (id: string | null) => void
  skill: string | null
  setSkill: (skill: string | null) => void
  toasts: { id: number; text: string }[]
  toast: (text: string) => void
  github: GithubInfo
}

const StudioContext = createContext<StudioValue | null>(null)

const modeLabel: Record<SceneMode, string> = {
  globe: 'Neural Globe',
  constellation: 'Data Constellation',
  terrain: 'Wave Terrain',
}

export function StudioProvider({ children }: { children: ReactNode }) {
  const [mode, setModeState] = useState<SceneMode>('globe')
  const [speed, setSpeed] = useState(1)
  const [density, setDensity] = useState(1)
  const [palette, setPalette] = useState(false)
  const [assistant, setAssistant] = useState(false)
  const [terminal, setTerminal] = useState(false)
  const [resume, setResume] = useState(false)
  const [projectId, setProjectId] = useState<string | null>(null)
  const [skill, setSkill] = useState<string | null>(null)
  const [toasts, setToasts] = useState<{ id: number; text: string }[]>([])
  const [github, setGithub] = useState<GithubInfo>(fallbackGithub)

  function toast(text: string) {
    const id = Date.now() + Math.random()
    setToasts((current) => [...current.slice(-3), { id, text }])
    window.setTimeout(() => setToasts((current) => current.filter((item) => item.id !== id)), 2800)
  }

  function setMode(next: SceneMode) {
    setModeState(next)
    toast(`3D scene · ${modeLabel[next]}`)
  }

  useEffect(() => {
    const open = palette || assistant || terminal || resume || projectId !== null
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [palette, assistant, terminal, resume, projectId])

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      const target = event.target as HTMLElement | null
      const typing = target?.tagName === 'INPUT' || target?.tagName === 'TEXTAREA' || target?.isContentEditable
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setPalette((open) => !open)
        return
      }
      if (!typing && event.key === '`' && !event.metaKey && !event.ctrlKey && !event.altKey) {
        event.preventDefault()
        setTerminal((open) => !open)
        return
      }
      if (event.key !== 'Escape') return
      if (palette) setPalette(false)
      else if (terminal) setTerminal(false)
      else if (resume) setResume(false)
      else if (assistant) setAssistant(false)
      else if (projectId) setProjectId(null)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [palette, terminal, resume, assistant, projectId])

  useEffect(() => {
    let cancel = false
    async function load() {
      try {
        const [userRes, repoRes] = await Promise.all([
          fetch('https://api.github.com/users/Nooguri13'),
          fetch('https://api.github.com/users/Nooguri13/repos?per_page=100&sort=updated'),
        ])
        if (!userRes.ok || !repoRes.ok) return
        const user = (await userRes.json()) as { public_repos?: number; followers?: number }
        const repos = (await repoRes.json()) as { name: string; stargazers_count: number; html_url: string; language: string | null }[]
        if (!Array.isArray(repos) || cancel) return
        const languages = new Map<string, number>()
        for (const repo of repos) {
          if (repo.language) languages.set(repo.language, (languages.get(repo.language) ?? 0) + 1)
        }
        const top = [...repos]
          .sort((a, b) => b.stargazers_count - a.stargazers_count || a.name.localeCompare(b.name))
          .slice(0, 4)
          .map((repo) => ({ name: repo.name, stars: repo.stargazers_count, url: repo.html_url }))
        if (cancel) return
        setGithub({
          repos: user.public_repos ?? fallbackGithub.repos,
          followers: user.followers ?? fallbackGithub.followers,
          languages: [...languages.entries()].sort((a, b) => b[1] - a[1]).slice(0, 4).map(([name]) => name),
          top: top.length ? top : fallbackGithub.top,
          live: true,
        })
      } catch {
        if (!cancel) setGithub(fallbackGithub)
      }
    }
    void load()
    return () => {
      cancel = true
    }
  }, [])

  const value = useMemo<StudioValue>(
    () => ({
      mode,
      setMode,
      speed,
      setSpeed,
      density,
      setDensity,
      palette,
      setPalette,
      assistant,
      setAssistant,
      terminal,
      setTerminal,
      resume,
      setResume,
      projectId,
      setProjectId,
      skill,
      setSkill,
      toasts,
      toast,
      github,
    }),
    [mode, speed, density, palette, assistant, terminal, resume, projectId, skill, toasts, github],
  )

  return <StudioContext.Provider value={value}>{children}</StudioContext.Provider>
}

export function useStudio() {
  const value = useContext(StudioContext)
  if (!value) throw new Error('useStudio must be used within StudioProvider')
  return value
}
