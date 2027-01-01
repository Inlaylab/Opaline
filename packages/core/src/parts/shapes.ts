/** Small path and gradient builders the 1.5 styles share. */

/** A rounded rectangle path. */
export const rr = (x: number, y: number, w: number, h: number, r: number): string =>
  `M${x + r} ${y}H${x + w - r}A${r} ${r} 0 0 1 ${x + w} ${y + r}V${y + h - r}A${r} ${r} 0 0 1 ${x + w - r} ${y + h}H${x + r}A${r} ${r} 0 0 1 ${x} ${y + h - r}V${y + r}A${r} ${r} 0 0 1 ${x + r} ${y}Z`

/**
 * A plump four-point sparkle, never a five-point star; `k` sets how full the sides are, as a share of
 * `r`.
 */
export function starD(x: number, y: number, r: number, k = 0.45): string {
  const f = (v: number) => v.toFixed(2)
  const c = r * k * 0.8
  return (
    `M${f(x)} ${f(y - r)}Q${f(x + c)} ${f(y - c)} ${f(x + r)} ${f(y)}` +
    `Q${f(x + c)} ${f(y + c)} ${f(x)} ${f(y + r)}Q${f(x - c)} ${f(y + c)} ${f(x - r)} ${f(y)}` +
    `Q${f(x - c)} ${f(y - c)} ${f(x)} ${f(y - r)}Z`
  )
}

export const stop = (offset: number, color: string, opacity = 1): string =>
  `<stop offset="${offset}" stop-color="${color}" stop-opacity="${opacity}"/>`
export const linear = (id: string, x2: number, y2: number, stops: string): string =>
  `<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${stops}</linearGradient>`
export const radial = (id: string, cx: number, cy: number, r: number, stops: string): string =>
  `<radialGradient id="${id}" cx="${cx}" cy="${cy}" r="${r}">${stops}</radialGradient>`
