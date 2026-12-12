export type Cloud = {
  positions: Float32Array
  colors: Float32Array
  lines: Float32Array
}

function paint(colors: Float32Array, index: number, lift: number) {
  colors[index * 3] = 0.72 + 0.2 * lift
  colors[index * 3 + 1] = 0.9 + 0.1 * lift
  colors[index * 3 + 2] = 0.34 + 0.16 * lift
}

export function buildConstellation(count: number): Cloud {
  const clusters = [
    [-0.9, 0.45, 0.1],
    [0.85, 0.35, -0.2],
    [0.15, -0.55, 0.35],
    [-0.4, -0.15, -0.7],
    [0.55, -0.2, 0.55],
  ]
  const positions = new Float32Array(count * 3)
  const colors = new Float32Array(count * 3)
  const points: Array<[number, number, number]> = []
  for (let i = 0; i < count; i += 1) {
    const cluster = clusters[i % clusters.length]
    const angle = i * 2.399
    const radius = 0.18 + ((i * 17) % 100) / 280
    const x = cluster[0] + Math.cos(angle) * radius
    const y = cluster[1] + Math.sin(angle * 1.3) * radius * 0.85
    const z = cluster[2] + Math.cos(angle * 0.7) * radius
    positions[i * 3] = x
    positions[i * 3 + 1] = y
    positions[i * 3 + 2] = z
    points.push([x, y, z])
    paint(colors, i, 0.4 + (i % 5) / 8)
  }
  const lines: number[] = []
  for (let i = 0; i < count; i += 1) {
    let best = Infinity
    let match = -1
    for (let j = i + 1; j < count; j += 1) {
      if (i % clusters.length !== j % clusters.length) continue
      const dx = points[i][0] - points[j][0]
      const dy = points[i][1] - points[j][1]
      const dz = points[i][2] - points[j][2]
      const d = dx * dx + dy * dy + dz * dz
      if (d < best) {
        best = d
        match = j
      }
    }
    if (match > i && best < 0.2) {
      lines.push(...points[i], ...points[match])
    }
  }
  return { positions, colors, lines: new Float32Array(lines) }
}

export function buildTerrain(n: number) {
  const count = n * n
  const positions = new Float32Array(count * 3)
  const colors = new Float32Array(count * 3)
  let i = 0
  for (let y = 0; y < n; y += 1) {
    for (let x = 0; x < n; x += 1) {
      const u = (x / (n - 1) - 0.5) * 3.4
      const v = (y / (n - 1) - 0.5) * 3.4
      positions[i * 3] = u
      positions[i * 3 + 1] = 0
      positions[i * 3 + 2] = v
      paint(colors, i, (Math.sin(u) + 1) / 2)
      i += 1
    }
  }
  return { positions, colors, n }
}
