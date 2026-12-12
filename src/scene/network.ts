export type NetworkData = {
  positions: Float32Array
  colors: Float32Array
  lines: Float32Array
}

/** Fibonacci sphere with a few nearest-neighbor links, used by the WebGL hero. */
export function buildNetwork(count: number): NetworkData {
  const positions = new Float32Array(count * 3)
  const colors = new Float32Array(count * 3)
  const points: Array<[number, number, number]> = []
  const golden = Math.PI * (3 - Math.sqrt(5))

  for (let i = 0; i < count; i += 1) {
    const y = 1 - (2 * (i + 0.5)) / count
    const radius = Math.sqrt(Math.max(0, 1 - y * y))
    const phi = i * golden
    const x = Math.cos(phi) * radius
    const z = Math.sin(phi) * radius
    positions[i * 3] = x
    positions[i * 3 + 1] = y
    positions[i * 3 + 2] = z
    points.push([x, y, z])

    const hub = i % 13 === 0 ? 1 : 0
    const lift = 0.55 + 0.45 * ((y + 1) / 2)
    colors[i * 3] = 0.72 + 0.22 * lift + hub * 0.06
    colors[i * 3 + 1] = 0.9 + 0.1 * lift
    colors[i * 3 + 2] = 0.32 + 0.18 * lift
  }

  const maxDist2 = count > 600 ? 0.032 : 0.05
  const line: number[] = []

  for (let i = 0; i < count; i += 1) {
    let bestA = Infinity
    let bestB = Infinity
    let bestC = Infinity
    let jA = -1
    let jB = -1
    let jC = -1
    const [x, y, z] = points[i]

    for (let j = 0; j < count; j += 1) {
      if (i === j) continue
      const dx = x - points[j][0]
      const dy = y - points[j][1]
      const dz = z - points[j][2]
      const dist = dx * dx + dy * dy + dz * dz
      if (dist < bestA) {
        bestC = bestB
        jC = jB
        bestB = bestA
        jB = jA
        bestA = dist
        jA = j
      } else if (dist < bestB) {
        bestC = bestB
        jC = jB
        bestB = dist
        jB = j
      } else if (dist < bestC) {
        bestC = dist
        jC = j
      }
    }

    const picks: Array<[number, number]> = [
      [jA, bestA],
      [jB, bestB],
      [jC, bestC],
    ]
    for (const [index, dist] of picks) {
      if (index > i && dist < maxDist2) {
        line.push(x, y, z, points[index][0], points[index][1], points[index][2])
      }
    }
  }

  return { positions, colors, lines: new Float32Array(line) }
}
