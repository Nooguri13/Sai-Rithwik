import { useEffect, useRef, type PointerEvent, type ReactNode } from 'react'
import { useMotion } from '../motion'

type TiltProps = {
  className?: string
  children: ReactNode
  maxX?: number
  maxY?: number
}

export function Tilt({ className, children, maxX = 6, maxY = 8 }: TiltProps) {
  const ref = useRef<HTMLDivElement>(null)
  const { paused } = useMotion()

  useEffect(() => {
    if (!paused) return
    ref.current?.style.setProperty('--rx', '0deg')
    ref.current?.style.setProperty('--ry', '0deg')
  }, [paused])

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    const element = ref.current
    if (!element || paused || event.pointerType === 'touch') return
    const rect = element.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width - 0.5
    const y = (event.clientY - rect.top) / rect.height - 0.5
    element.style.setProperty('--rx', `${(-y * maxX).toFixed(2)}deg`)
    element.style.setProperty('--ry', `${(x * maxY).toFixed(2)}deg`)
    element.style.setProperty('--sx', `${((event.clientX - rect.left) / rect.width) * 100}%`)
    element.style.setProperty('--sy', `${((event.clientY - rect.top) / rect.height) * 100}%`)
    element.style.setProperty('--mx', `${(x * 8).toFixed(1)}px`)
    element.style.setProperty('--my', `${(y * 6).toFixed(1)}px`)
  }

  function reset() {
    ref.current?.style.setProperty('--rx', '0deg')
    ref.current?.style.setProperty('--ry', '0deg')
  }

  return (
    <div ref={ref} className={className} onPointerMove={onPointerMove} onPointerLeave={reset}>
      {children}
    </div>
  )
}
