import { PerformanceMonitor, PointMaterial } from '@react-three/drei'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Component, useEffect, useMemo, useRef, useState, type ReactNode, type RefObject } from 'react'
import * as THREE from 'three'
import { buildNetwork } from '../scene/network'

type Pointer = { x: number; y: number }

type GlobeProps = {
  paused: boolean
  pointer: RefObject<Pointer>
  scroll: RefObject<number>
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

function AdaptiveQuality() {
  const setDpr = useThree((state) => state.setDpr)
  return (
    <PerformanceMonitor
      factor={1}
      flipflops={3}
      onChange={({ factor }) => {
        setDpr(Math.max(1, Math.min(1.6, 0.75 + factor * 0.85)))
      }}
    />
  )
}

function OrbitalRings({ paused }: { paused: boolean }) {
  const outer = useRef<THREE.Mesh>(null)
  const inner = useRef<THREE.Mesh>(null)

  useFrame((_, delta) => {
    if (paused || !outer.current || !inner.current) return
    outer.current.rotation.z += delta * 0.12
    inner.current.rotation.x += delta * 0.08
  })

  return (
    <group>
      <mesh ref={outer} rotation={[1.15, 0.15, 0.2]}>
        <torusGeometry args={[1.38, 0.0045, 12, 140]} />
        <meshBasicMaterial color="#d0fa69" transparent opacity={0.55} toneMapped={false} />
      </mesh>
      <mesh ref={inner} rotation={[0.35, 1.05, 0.4]}>
        <torusGeometry args={[1.58, 0.0035, 12, 140]} />
        <meshBasicMaterial color="#e9ffb8" transparent opacity={0.28} toneMapped={false} />
      </mesh>
    </group>
  )
}

function NeuralGlobe({ paused, pointer, scroll, count }: GlobeProps & { count: number }) {
  const group = useRef<THREE.Group>(null)
  const spin = useRef(0.4)
  const data = useMemo(() => buildNetwork(count), [count])

  const pointGeo = useMemo(() => {
    const geometry = new THREE.BufferGeometry()
    geometry.setAttribute('position', new THREE.BufferAttribute(data.positions, 3))
    geometry.setAttribute('color', new THREE.BufferAttribute(data.colors, 3))
    return geometry
  }, [data])

  const lineGeo = useMemo(() => {
    const geometry = new THREE.BufferGeometry()
    geometry.setAttribute('position', new THREE.BufferAttribute(data.lines, 3))
    return geometry
  }, [data])

  useEffect(() => {
    return () => {
      pointGeo.dispose()
      lineGeo.dispose()
    }
  }, [pointGeo, lineGeo])

  useFrame((_, delta) => {
    const node = group.current
    if (!node || paused) return
    const px = pointer.current?.x ?? 0
    const py = pointer.current?.y ?? 0
    const depth = scroll.current ?? 0
    spin.current += delta * 0.16
    node.rotation.y = THREE.MathUtils.damp(node.rotation.y, spin.current + px * 0.55, 2.6, delta)
    node.rotation.x = THREE.MathUtils.damp(node.rotation.x, -py * 0.28 + depth * 0.75, 2.6, delta)
    node.position.x = THREE.MathUtils.damp(node.position.x, px * 0.18, 2.4, delta)
    node.position.y = THREE.MathUtils.damp(node.position.y, -py * 0.1, 2.4, delta)
    node.position.z = THREE.MathUtils.damp(node.position.z, -depth * 0.95, 2.4, delta)
    const scale = 1 - depth * 0.08
    node.scale.setScalar(THREE.MathUtils.damp(node.scale.x, scale, 2.4, delta))
  })

  return (
    <>
      <AdaptiveQuality />
      <group ref={group}>
        <mesh raycast={() => null}>
          <sphereGeometry args={[0.96, 36, 36]} />
          <meshBasicMaterial color="#182214" transparent opacity={0.55} depthWrite={false} />
        </mesh>
        <mesh raycast={() => null}>
          <icosahedronGeometry args={[1.01, 1]} />
          <meshBasicMaterial color="#d0fa69" wireframe transparent opacity={0.08} toneMapped={false} />
        </mesh>
        <lineSegments geometry={lineGeo} raycast={() => null}>
          <lineBasicMaterial color="#c6ef78" transparent opacity={0.22} toneMapped={false} />
        </lineSegments>
        <points geometry={pointGeo} raycast={() => null}>
          <PointMaterial
            transparent
            vertexColors
            size={0.09}
            sizeAttenuation
            depthWrite={false}
            opacity={0.28}
            blending={THREE.AdditiveBlending}
            toneMapped={false}
          />
        </points>
        <points geometry={pointGeo} raycast={() => null}>
          <PointMaterial
            transparent
            vertexColors
            size={0.032}
            sizeAttenuation
            depthWrite={false}
            opacity={0.95}
            blending={THREE.AdditiveBlending}
            toneMapped={false}
          />
        </points>
        <OrbitalRings paused={paused} />
      </group>
    </>
  )
}

function FlatGlobe({ paused, pointer, scroll }: GlobeProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const context = canvas.getContext('2d')
    if (!context) return

    const count = 300
    const golden = Math.PI * (3 - Math.sqrt(5))
    const nodes = Array.from({ length: count }, (_, index) => {
      const y = 1 - (2 * (index + 0.5)) / count
      const radius = Math.sqrt(Math.max(0, 1 - y * y))
      const phi = index * golden
      return { x: Math.cos(phi) * radius, y, z: Math.sin(phi) * radius }
    })
    const edges: Array<[number, number]> = []
    for (let i = 0; i < count; i += 1) {
      let best = Infinity
      let match = -1
      for (let j = i + 1; j < count; j += 1) {
        const dx = nodes[i].x - nodes[j].x
        const dy = nodes[i].y - nodes[j].y
        const dz = nodes[i].z - nodes[j].z
        const dist = dx * dx + dy * dy + dz * dz
        if (dist < best) {
          best = dist
          match = j
        }
      }
      if (match >= 0 && best < 0.05) edges.push([i, match])
    }

    let angle = 0.4
    let frame = 0
    let running = true
    let lastW = 0
    let lastH = 0

    const draw = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      const bufferW = Math.max(1, Math.floor(rect.width * dpr))
      const bufferH = Math.max(1, Math.floor(rect.height * dpr))
      if (bufferW !== lastW || bufferH !== lastH) {
        lastW = bufferW
        lastH = bufferH
        canvas.width = bufferW
        canvas.height = bufferH
      }
      context.setTransform(dpr, 0, 0, dpr, 0, 0)
      const width = rect.width
      const height = rect.height
      context.clearRect(0, 0, width, height)
      const radius = Math.min(width, height) * 0.36
      const px = paused ? 0 : (pointer.current?.x ?? 0)
      const py = paused ? 0 : (pointer.current?.y ?? 0)
      const depth = scroll.current ?? 0
      const ca = Math.cos(angle + px * 0.4)
      const sa = Math.sin(angle + px * 0.4)
      const tilt = 0.32 - py * 0.2 + depth * 0.45
      const ct = Math.cos(tilt)
      const st = Math.sin(tilt)
      const projected = nodes.map((node) => {
        const x = node.x * ca + node.z * sa
        const z = -node.x * sa + node.z * ca
        const y = node.y * ct - z * st
        const z2 = node.y * st + z * ct
        const perspective = 2.7 / (2.7 - z2 * 0.42)
        return {
          x: width / 2 + x * radius * perspective,
          y: height / 2 + y * radius * perspective * (1 - depth * 0.08),
          z: z2,
        }
      })

      context.lineWidth = 0.7
      for (const [i, j] of edges) {
        const a = projected[i]
        const b = projected[j]
        const opacity = 0.05 + ((a.z + b.z + 2) / 4) * 0.2
        context.strokeStyle = `rgba(208, 250, 105, ${opacity.toFixed(3)})`
        context.beginPath()
        context.moveTo(a.x, a.y)
        context.lineTo(b.x, b.y)
        context.stroke()
      }
      for (const point of projected) {
        const opacity = 0.28 + (point.z + 1) * 0.34
        context.fillStyle = `rgba(208, 250, 105, ${opacity.toFixed(3)})`
        context.beginPath()
        context.arc(point.x, point.y, point.z > 0.45 ? 2.2 : 1.25, 0, Math.PI * 2)
        context.fill()
      }
    }

    draw()
    const observer = new ResizeObserver(() => draw())
    observer.observe(canvas)
    if (!paused) {
      const tick = () => {
        if (!running) return
        if (document.visibilityState !== 'hidden') {
          angle += 0.004
          draw()
        }
        frame = window.requestAnimationFrame(tick)
      }
      frame = window.requestAnimationFrame(tick)
    }

    return () => {
      running = false
      window.cancelAnimationFrame(frame)
      observer.disconnect()
    }
  }, [paused, pointer, scroll])

  return <canvas ref={canvasRef} className="flat-globe" aria-hidden="true" />
}

export function Globe({ paused, pointer, scroll }: GlobeProps) {
  const [mode, setMode] = useState<'webgl' | 'fallback'>(() => (supportsWebGL() ? 'webgl' : 'fallback'))
  const [count, setCount] = useState(() => (window.matchMedia('(max-width: 700px)').matches ? 420 : 760))

  useEffect(() => {
    const media = window.matchMedia('(max-width: 700px)')
    const apply = () => setCount(media.matches ? 420 : 760)
    apply()
    media.addEventListener('change', apply)
    return () => media.removeEventListener('change', apply)
  }, [])

  if (mode === 'fallback') {
    return <FlatGlobe paused={paused} pointer={pointer} scroll={scroll} />
  }

  const fallback = <FlatGlobe paused={paused} pointer={pointer} scroll={scroll} />

  return (
    <SceneBoundary fallback={fallback}>
      <Canvas
        flat
        dpr={[1, 1.5]}
        frameloop={paused ? 'demand' : 'always'}
        camera={{ position: [0, 0.06, 4.25], fov: 40, near: 0.1, far: 20 }}
        gl={{
          alpha: true,
          antialias: true,
          powerPreference: 'high-performance',
          failIfMajorPerformanceCaveat: false,
        }}
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
        onCreated={({ gl }) => {
          gl.setClearColor(0x000000, 0)
          gl.domElement.addEventListener('webglcontextlost', (event) => {
            event.preventDefault()
            setMode('fallback')
          })
        }}
      >
        <NeuralGlobe paused={paused} pointer={pointer} scroll={scroll} count={count} />
      </Canvas>
    </SceneBoundary>
  )
}
