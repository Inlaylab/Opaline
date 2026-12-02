/**
 * Contour lines of a height field at one level (marching squares). `field` holds (n+1)² heights, row
 * by row. Each line is flat `[x, y, …]` in 0 to 100; a closed line repeats its first point.
 */
export function contours(field: Float64Array, n: number, level: number): number[][] {
  const N = n + 1
  const V = N * N
  // A crossing is named by its cell edge: horizontal `j*N+i`, vertical `V + j*N+i`. Each edge borders
  // two cells, so it has at most two neighbours.
  const next = new Int32Array(V * 4).fill(-1)
  const link = (a: number, b: number) => {
    next[a * 2 + (next[a * 2]! < 0 ? 0 : 1)] = b
    next[b * 2 + (next[b * 2]! < 0 ? 0 : 1)] = a
  }
  const edges: number[] = []
  for (let j = 0; j < n; j++)
    for (let i = 0; i < n; i++) {
      const k = j * N + i
      const m =
        (field[k]! > level ? 8 : 0) |
        (field[k + 1]! > level ? 4 : 0) |
        (field[k + N + 1]! > level ? 2 : 0) |
        (field[k + N]! > level ? 1 : 0)
      if (m === 0 || m === 15) continue
      const top = k
      const bottom = k + N
      const left = V + k
      const right = V + k + 1
      const join = (a: number, b: number) => {
        edges.push(a, b)
        link(a, b)
      }
      if (m === 1 || m === 14) join(left, bottom)
      else if (m === 2 || m === 13) join(bottom, right)
      else if (m === 3 || m === 12) join(left, right)
      else if (m === 4 || m === 11) join(top, right)
      else if (m === 6 || m === 9) join(top, bottom)
      else if (m === 7 || m === 8) join(top, left)
      else if (m === 5) {
        join(top, left)
        join(bottom, right)
      } else {
        join(top, right)
        join(left, bottom)
      }
    }
  const step = 100 / n
  const push = (out: number[], e: number) => {
    const across = e < V
    const k = across ? e : e - V
    const a = field[k]!
    const b = field[across ? k + 1 : k + N]!
    const u = (level - a) / (b - a)
    const i = k % N
    const j = (k - i) / N
    out.push((across ? i + u : i) * step, (across ? j : j + u) * step)
  }
  const seen = new Uint8Array(V * 2)
  const walk = (start: number): number[] => {
    const out: number[] = []
    let e = start
    let from = -1
    for (;;) {
      seen[e] = 1
      push(out, e)
      const [a, b] = [next[e * 2]!, next[e * 2 + 1]!]
      const to = a >= 0 && a !== from && !seen[a] ? a : b >= 0 && b !== from && !seen[b] ? b : -1
      if (to < 0) {
        if (e !== start && (a === start || b === start) && from !== start) push(out, start)
        return out
      }
      from = e
      e = to
    }
  }
  const lines: number[][] = []
  // Open lines first, from an end; what is left is closed.
  for (const e of edges) if (!seen[e] && next[e * 2 + 1]! < 0) lines.push(walk(e))
  for (const e of edges) if (!seen[e]) lines.push(walk(e))
  return lines
}
