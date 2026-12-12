import { Canvas } from '@react-three/fiber'
import { Component, useEffect, useRef, useState, type ReactNode, type RefObject } from 'react'
import { LiveScene } from './LiveScene'
import type { SceneMode } from '../studio'

type Pointer = { x: number; y: number }

export type GlobeProps = {
  paused: boolean
  pointer: RefObject<Pointer>
  scroll: RefObject<number>
  orbit: RefObject<{ x: number; y: number }>
  pulse: RefObject<number>
  sceneMode: SceneMode
  speed: number
  density: number
  dragging: boolean
}

function supportsWebGL() {
  try {
    const canvas = document.createElement('canvas')
    return Boolean(canvas.getContext('webgl2') || canvas.getContext('webgl'))
  } catch {
    return false
  }
}

class SceneBoundary extends Component<{ children: ReactNode; fallback: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children
  }
}

function FlatGlobe({ paused, pointer, scroll, sceneMode }: Pick<GlobeProps, 'paused' | 'pointer' | 'scroll' | 'sceneMode'>) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const context = canvas.getContext('2d')
    if (!context) return
    let frame = 0
    let running = true
    const draw = (angle: number) => {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      canvas.width = Math.max(1, Math.floor(rect.width * dpr))
      canvas.height = Math.max(1, Math.floor(rect.height * dpr))
      context.setTransform(dpr, 0, 0, dpr, 0, 0)
      context.clearRect(0, 0, rect.width, rect.height)
      const count = sceneMode === 'terrain' ? 180 : 220
      for (let i = 0; i < count; i += 1) {
        const t = i / count
        const x = sceneMode === 'terrain' ? (t - 0.5) * rect.width * 0.8 + rect.width / 2 : rect.width / 2 + Math.cos(t * Math.PI * 8 + angle) * Math.min(rect.width, rect.height) * 0.28
        const y = sceneMode === 'terrain'
          ? rect.height / 2 + Math.sin(t * 12 + angle * 2) * 36
          : rect.height / 2 + Math.sin(t * Math.PI * 6 + angle) * Math.min(rect.width, rect.height) * 0.22
        context.fillStyle = 'rgba(208, 250, 105, 0.75)'
        context.beginPath()
        context.arc(x, y, 1.4, 0, Math.PI * 2)
        context.fill()
      }
    }
    draw(0.4)
    if (!paused) {
      let angle = 0.4
      const tick = () => {
        if (!running) return
        angle += 0.01
        draw(angle)
        frame = window.requestAnimationFrame(tick)
      }
      frame = window.requestAnimationFrame(tick)
    }
    return () => {
      running = false
      window.cancelAnimationFrame(frame)
    }
  }, [paused, pointer, scroll, sceneMode])
  return <canvas ref={canvasRef} className="flat-globe" aria-hidden="true" />
}

export function Globe(props: GlobeProps) {
  const [mode, setMode] = useState<'webgl' | 'fallback'>(() => (supportsWebGL() ? 'webgl' : 'fallback'))
  if (mode === 'fallback') return <FlatGlobe paused={props.paused} pointer={props.pointer} scroll={props.scroll} sceneMode={props.sceneMode} />
  const fallback = <FlatGlobe paused={props.paused} pointer={props.pointer} scroll={props.scroll} sceneMode={props.sceneMode} />
  return (
    <SceneBoundary fallback={fallback}>
      <Canvas
        flat
        dpr={[1, 1.5]}
        frameloop={!props.paused || props.dragging ? 'always' : 'demand'}
        camera={{ position: [0, 0.15, 4.4], fov: 40, near: 0.1, far: 20 }}
        gl={{ alpha: true, antialias: true, powerPreference: 'high-performance', failIfMajorPerformanceCaveat: false }}
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
        onCreated={({ gl }) => {
          gl.setClearColor(0x000000, 0)
          gl.domElement.addEventListener('webglcontextlost', (event) => {
            event.preventDefault()
            setMode('fallback')
          })
        }}
      >
        <LiveScene
          paused={props.paused}
          pointer={props.pointer}
          scroll={props.scroll}
          orbit={props.orbit}
          pulse={props.pulse}
          sceneMode={props.sceneMode}
          speed={props.speed}
          density={props.density}
        />
      </Canvas>
    </SceneBoundary>
  )
}
