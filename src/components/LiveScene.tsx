import { PerformanceMonitor, PointMaterial } from '@react-three/drei'
import { useFrame, useThree } from '@react-three/fiber'
import { useEffect, useMemo, useRef, type RefObject } from 'react'
import * as THREE from 'three'
import { buildNetwork } from '../scene/network'
import { buildConstellation, buildTerrain } from '../scene/modes'
import type { SceneMode } from '../studio'

type Pointer = { x: number; y: number }

type LiveSceneProps = {
  paused: boolean
  pointer: RefObject<Pointer>
  scroll: RefObject<number>
  orbit: RefObject<{ x: number; y: number }>
  pulse: RefObject<number>
  sceneMode: SceneMode
  speed: number
  density: number
}

function AdaptiveQuality() {
  const setDpr = useThree((state) => state.setDpr)
  return (
    <PerformanceMonitor
      factor={1}
      flipflops={3}
      onChange={({ factor }) => setDpr(Math.max(1, Math.min(1.5, 0.75 + factor * 0.75)))}
    />
  )
}

export function LiveScene({ paused, pointer, scroll, orbit, pulse, sceneMode, speed, density }: LiveSceneProps) {
  const group = useRef<THREE.Group>(null)
  const ring = useRef<THREE.Mesh>(null)
  const spin = useRef(0.4)
  const mobile = typeof window !== 'undefined' && window.matchMedia('(max-width: 700px)').matches
  const count = Math.max(180, Math.round((mobile ? 360 : 640) * density))
  const terrainN = Math.max(16, Math.round((mobile ? 22 : 30) * Math.sqrt(density)))

  const cloud = useMemo(() => {
    if (sceneMode === 'constellation') return buildConstellation(count)
    if (sceneMode === 'globe') return buildNetwork(count)
    return null
  }, [sceneMode, count])

  const terrain = useMemo(() => (sceneMode === 'terrain' ? buildTerrain(terrainN) : null), [sceneMode, terrainN])

  const pointGeo = useMemo(() => {
    const source = cloud ?? terrain
    if (!source) return null
    const geometry = new THREE.BufferGeometry()
    geometry.setAttribute('position', new THREE.BufferAttribute(source.positions, 3))
    geometry.setAttribute('color', new THREE.BufferAttribute(source.colors, 3))
    return geometry
  }, [cloud, terrain])

  const lineGeo = useMemo(() => {
    if (!cloud) return null
    const geometry = new THREE.BufferGeometry()
    geometry.setAttribute('position', new THREE.BufferAttribute(cloud.lines, 3))
    return geometry
  }, [cloud])

  useEffect(() => {
    return () => {
      pointGeo?.dispose()
      lineGeo?.dispose()
    }
  }, [pointGeo, lineGeo])

  useFrame((_, delta) => {
    const node = group.current
    if (!node || !pointGeo) return
    const dt = delta * speed
    if (!paused) spin.current += dt * (sceneMode === 'terrain' ? 0.35 : 0.16)
    const px = paused ? 0 : (pointer.current?.x ?? 0)
    const py = paused ? 0 : (pointer.current?.y ?? 0)
    const depth = scroll.current ?? 0
    const ox = orbit.current?.x ?? 0
    const oy = orbit.current?.y ?? 0
    node.rotation.y = THREE.MathUtils.damp(node.rotation.y, spin.current + oy + px * 0.28, 2.8, delta)
    node.rotation.x = THREE.MathUtils.damp(node.rotation.x, ox - py * 0.18 + (sceneMode === 'terrain' ? -0.7 : depth * 0.4), 2.8, delta)
    node.position.z = THREE.MathUtils.damp(node.position.z, -depth * 0.7, 2.4, delta)

    if (terrain && !paused) {
      const array = pointGeo.attributes.position.array as Float32Array
      const time = spin.current
      const n = terrain.n
      let index = 0
      for (let y = 0; y < n; y += 1) {
        for (let x = 0; x < n; x += 1) {
          const u = array[index * 3]
          const v = array[index * 3 + 2]
          array[index * 3 + 1] = Math.sin(u * 2.2 + time) * Math.cos(v * 1.8 + time * 0.65) * 0.28
          index += 1
        }
      }
      pointGeo.attributes.position.needsUpdate = true
    }

    const amount = pulse.current ?? 0
    if (ring.current) {
      ring.current.visible = amount > 0.03
      ring.current.scale.setScalar(0.35 + (1 - amount) * 2.6)
      const material = ring.current.material
      if (material instanceof THREE.MeshBasicMaterial) material.opacity = amount
    }
    if (pulse.current !== undefined) pulse.current = Math.max(0, amount - delta * 0.85)
  })

  if (!pointGeo) return null
  const pointSize = sceneMode === 'terrain' ? 0.045 : sceneMode === 'constellation' ? 0.05 : 0.032

  return (
    <>
      <AdaptiveQuality />
      <group ref={group}>
        {sceneMode === 'globe' && (
          <mesh raycast={() => null}>
            <sphereGeometry args={[0.96, 32, 32]} />
            <meshBasicMaterial color="#182214" transparent opacity={0.35} depthWrite={false} />
          </mesh>
        )}
        {lineGeo && (
          <lineSegments geometry={lineGeo} raycast={() => null}>
            <lineBasicMaterial color="#c6ef78" transparent opacity={0.28} toneMapped={false} />
          </lineSegments>
        )}
        <points geometry={pointGeo} raycast={() => null}>
          <PointMaterial
            transparent
            vertexColors
            size={pointSize}
            sizeAttenuation
            depthWrite={false}
            opacity={0.95}
            blending={THREE.AdditiveBlending}
            toneMapped={false}
          />
        </points>
        <mesh ref={ring} rotation={[Math.PI / 2.2, 0.2, 0]} visible={false} raycast={() => null}>
          <torusGeometry args={[1, 0.012, 8, 80]} />
          <meshBasicMaterial color="#d0fa69" transparent opacity={0} toneMapped={false} />
        </mesh>
      </group>
    </>
  )
}
