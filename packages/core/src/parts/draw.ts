import { num } from '../svg.ts'

/** Short SVG builders for the styles drawn from many small parts. `extra` is raw attributes. */
export const path = (d: string, fill: string, extra = ''): string =>
  `<path d="${d}" fill="${fill}"${extra && ' ' + extra}/>`
export const line = (d: string, color: string, width = 2.4, extra = ''): string =>
  `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"${extra && ' ' + extra}/>`
export const circle = (x: number, y: number, r: number, fill: string, extra = ''): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"${extra && ' ' + extra}/>`
export const ellipse = (
  x: number,
  y: number,
  rx: number,
  ry: number,
  fill: string,
  extra = '',
): string =>
  `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}"${extra && ' ' + extra}/>`
/** Mirrors a drawing left to right. */
export const mirror = (svg: string): string =>
  `<g transform="translate(100 0) scale(-1 1)">${svg}</g>`
/** Rounds every decimal of four places or more in a finished drawing, so no engine's float noise reaches the output. */
export const tidy = (svg: string): string =>
  svg.replace(/-?\d*\.\d{4,}(?:e[-+]?\d+)?|-?\d+e-\d+/g, (m) => num(Number(m)))
