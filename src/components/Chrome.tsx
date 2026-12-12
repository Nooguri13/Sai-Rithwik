import { useEffect, useState } from 'react'
import { useMotion } from '../motion'
import { useStudio } from '../studio'
import { Icon } from './Icons'

export function Chrome() {
  const { paused } = useMotion()
  const [progress, setProgress] = useState(0)
  const [showTop, setShowTop] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      const height = document.documentElement.scrollHeight - window.innerHeight
      setProgress(height > 0 ? window.scrollY / height : 0)
      setShowTop(window.scrollY > 500)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (paused) return
    function onMove(event: PointerEvent) {
      const target = (event.target as HTMLElement | null)?.closest<HTMLElement>('.magnetic')
      if (!target) return
      const rect = target.getBoundingClientRect()
      const x = event.clientX - (rect.left + rect.width / 2)
      const y = event.clientY - (rect.top + rect.height / 2)
      target.style.setProperty('--mx', `${(x * 0.12).toFixed(1)}px`)
      target.style.setProperty('--my', `${(y * 0.16).toFixed(1)}px`)
    }
    function onLeave(event: PointerEvent) {
      const target = (event.target as HTMLElement | null)?.closest<HTMLElement>('.magnetic')
      target?.style.setProperty('--mx', '0px')
      target?.style.setProperty('--my', '0px')
    }
    document.addEventListener('pointermove', onMove)
    document.addEventListener('pointerout', onLeave)
    return () => {
      document.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerout', onLeave)
    }
  }, [paused])

  const { setPalette } = useStudio()

  return (
    <>
      <div className="progress" style={{ transform: `scaleX(${progress})` }} aria-hidden="true" />
      {showTop && (
        <button type="button" className="to-top" onClick={() => window.scrollTo({ top: 0, behavior: paused ? 'auto' : 'smooth' })}>
          Top <Icon name="arrow-up" />
        </button>
      )}
      <button type="button" className="sr-only" onClick={() => setPalette(true)}>
        Command palette
      </button>
    </>
  )
}
