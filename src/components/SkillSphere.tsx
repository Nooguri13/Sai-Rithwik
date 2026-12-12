import { useEffect, useRef } from 'react'
import { orbitSkills } from '../content'
import { useMotion } from '../motion'
import { useStudio } from '../studio'

export function SkillSphere() {
  const { paused } = useMotion()
  const studio = useStudio()
  const stage = useRef<HTMLDivElement>(null)
  const rotation = useRef({ x: -12, y: 18 })
  const drag = useRef<{ x: number; y: number } | null>(null)

  useEffect(() => {
    let frame = 0
    const tick = () => {
      const node = stage.current
      if (node && !paused && !drag.current) {
        rotation.current.y += 0.15
        node.style.setProperty('--ry', `${rotation.current.y}deg`)
        node.style.setProperty('--rx', `${rotation.current.x}deg`)
      }
      frame = window.requestAnimationFrame(tick)
    }
    if (!paused) frame = window.requestAnimationFrame(tick)
    return () => window.cancelAnimationFrame(frame)
  }, [paused])

  const nodes = orbitSkills.map((name, index) => {
    const y = 1 - (2 * (index + 0.5)) / orbitSkills.length
    const radius = Math.sqrt(Math.max(0, 1 - y * y))
    const phi = index * Math.PI * (3 - Math.sqrt(5))
    return { name, x: Math.cos(phi) * radius, y, z: Math.sin(phi) * radius }
  })

  return (
    <div
      className="sphere-stage"
      onPointerDown={(event) => {
        if (event.target instanceof HTMLElement && event.target.closest('button')) return
        drag.current = { x: event.clientX, y: event.clientY }
      }}
      onPointerMove={(event) => {
        if (!drag.current || !stage.current) return
        rotation.current.y += event.clientX - drag.current.x
        rotation.current.x += event.clientY - drag.current.y
        drag.current = { x: event.clientX, y: event.clientY }
        stage.current.style.setProperty('--ry', `${rotation.current.y}deg`)
        stage.current.style.setProperty('--rx', `${rotation.current.x}deg`)
      }}
      onPointerUp={() => {
        drag.current = null
      }}
      onPointerLeave={() => {
        drag.current = null
      }}
    >
      <div className="sphere" ref={stage}>
        {nodes.map((node) => (
          <button
            key={node.name}
            type="button"
            className={studio.skill === node.name ? 'is-on' : undefined}
            style={{ ['--x' as string]: node.x, ['--y' as string]: node.y, ['--z' as string]: node.z }}
            onClick={() => {
              const next = studio.skill === node.name ? null : node.name
              studio.setSkill(next)
              if (node.name === 'Three.js') studio.toast('This hero is built with Three.js and React.')
              else if (next) studio.toast(`Filtering work for ${next}`)
              document.querySelector('#work')?.scrollIntoView({ behavior: 'smooth' })
            }}
          >
            {node.name}
          </button>
        ))}
      </div>
    </div>
  )
}
