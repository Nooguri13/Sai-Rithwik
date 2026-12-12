import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'

type MotionValue = {
  paused: boolean
  toggle: () => void
}

const MotionContext = createContext<MotionValue | null>(null)

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function MotionProvider({ children }: { children: ReactNode }) {
  const [paused, setPaused] = useState(prefersReducedMotion)

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = () => setPaused(media.matches)
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle('motion-off', paused)
  }, [paused])

  const value = useMemo(
    () => ({
      paused,
      toggle: () => setPaused((current) => !current),
    }),
    [paused],
  )

  return <MotionContext.Provider value={value}>{children}</MotionContext.Provider>
}

export function useMotion() {
  const value = useContext(MotionContext)
  if (!value) {
    throw new Error('useMotion must be used within MotionProvider')
  }
  return value
}
