import { num } from '../svg.ts'
import type { OwnEyes, Paint } from './face.ts'
import { C as c, E as e, P as f, stroke } from './face.ts'
import { lch } from '../styles/paint.ts'

// Each of these belongs to one style and is made from what that style is about. All of them keep the
// shared eye's place and size, so every expression, hat and finish still fits.
/** A lens moon: the smile of a closed eye, thick in the middle. `k` -1 turns it over. */
const crescent = (x: number, k: number, p: Paint) =>
  f(
    `M${num(x - 6.4)} ${num(2.6 * k)}C${num(x - 5)} ${num(-6.6 * k)} ${num(x + 5)} ${num(-6.6 * k)} ${num(x + 6.4)} ${num(2.6 * k)}C${num(x + 3.4)} ${num(-1.8 * k)} ${num(x - 3.4)} ${num(-1.8 * k)} ${num(x - 6.4)} ${num(2.6 * k)}Z`,
    p.ink,
  )

/** Cosmos: every eye is a moon in one of its phases. */
export const MOONS: OwnEyes = {
  name: 'moons',
  draw(kind, x, [lx, ly], p) {
    const moon = p.lights ? '#fff3c4' : p.w
    const pit = p.lights ? '#ecd48a' : p.w
    const phase = (r: number, dx: number, dy: number, dark: number) =>
      c(x, 0, r + 0.9, p.ink) +
      c(x, 0, r, moon) +
      c(x - r * 0.62, r * 0.42, 1, pit) +
      c(x - r * 0.3, r * 0.74, 0.7, pit) +
      c(x + dx + lx * 0.5, dy + ly * 0.5, dark, p.ink) +
      c(x + dx - 1.3 + lx * 0.5, dy - 1.5 + ly * 0.5, 1.3, p.w)
    switch (kind) {
      case 'round':
        return phase(6.9, 1.2, -1, 4.5)
      case 'dot':
        return phase(6.1, 1.5, -1.1, 4.5)
      case 'tall':
        return phase(6.6, 0, -2.2, 4.3)
      case 'shine':
        return phase(7.4, 1, -0.8, 5.5) + c(x + 3, 1.8, 0.9, p.w)
      // A night sky with one star, for the starry looks.
      case 'star':
      case 'sparkle':
        return (
          c(x, 0, 7, p.ink) +
          f(
            `M${num(x - 0.6)} -6Q${num(x + 0.3)} -1.5 ${num(x + 4.6)} -0.6Q${num(x + 0.3)} 0.3 ${num(x - 0.6)} 4.8Q${num(x - 1.5)} 0.3 ${num(x - 5.8)} -0.6Q${num(x - 1.5)} -1.5 ${num(x - 0.6)} -6Z`,
            moon,
          ) +
          c(x + 3.4, 3.4, 1, p.w)
        )
      case 'half':
        return (
          f(`M${num(x - 6.6)} -1A6.6 6.6 0 0 0 ${num(x + 6.6)} -1Z`, p.ink) +
          f(`M${num(x - 5.2)} 0A5.2 5.2 0 0 0 ${num(x)} 4.8A7 7 0 0 1 ${num(x - 1.4)} 0Z`, moon)
        )
      case 'arc':
        return crescent(x, 1, p)
      case 'lid':
        return crescent(x, -1, p)
    }
    return undefined
  },
}

/** Gradient: each eye is a small sunrise, in three steps of the body's own colour. */
export const SUNRISE: OwnEyes = {
  name: 'sunrise',
  draw(kind, x, [lx, ly], p, hue) {
    const rise = (rx: number, ry: number) => {
      const X = x + lx * 0.4
      const Y = ly * 0.3
      return (
        e(X, Y, rx, ry, p.ink) +
        e(X, Y + ry * 0.3, rx * 0.74, ry * 0.64, lch(0.5, 0.17, hue + 25)) +
        e(X, Y + ry * 0.52, rx * 0.5, ry * 0.4, lch(0.8, 0.14, hue + 55)) +
        c(X - rx * 0.3, Y - ry * 0.42, rx * 0.34, p.w)
      )
    }
    switch (kind) {
      case 'round':
        return rise(6.6, 8)
      case 'dot':
        return rise(5.6, 7)
      case 'tall':
        return rise(4.8, 8)
      case 'shine':
        return rise(7.4, 8.2)
      case 'star':
      case 'sparkle':
        return (
          f(
            `M${num(x)} -9.6C${num(x + 1.5)} -2.6 ${num(x + 2.6)} -1.5 ${num(x + 8)} 0C${num(x + 2.6)} 1.5 ${num(x + 1.5)} 2.6 ${num(x)} 9.6C${num(x - 1.5)} 2.6 ${num(x - 2.6)} 1.5 ${num(x - 8)} 0C${num(x - 2.6)} -1.5 ${num(x - 1.5)} -2.6 ${num(x)} -9.6Z`,
            p.ink,
          ) + c(x, 0, 1.9, lch(0.84, 0.14, hue + 55))
        )
      case 'arc':
        return crescent(x, 1, p)
      case 'lid':
        return crescent(x, -1, p)
    }
    return undefined
  },
}

/** Plush: eyes sewn on, like the toy in the name: four-hole buttons and stitched lids. */
export const BUTTONS: OwnEyes = {
  name: 'buttons',
  draw(kind, x, [lx, ly], p, hue) {
    const X = x + lx * 0.3
    const Y = ly * 0.3
    const thread = lch(0.9, 0.11, hue + 150)
    // Four holes, never a cross of thread: crossed eyes read as knocked out.
    const button = (r: number, turn: number) =>
      c(X, Y, r, p.ink) +
      c(X, Y, r - 1.6, lch(0.42, 0.08, hue)) +
      `<path d="M-1.8 -1.8h.01M1.8 -1.8h.01M-1.8 1.8h.01M1.8 1.8h.01" stroke="${thread}" stroke-width="2" stroke-linecap="round" transform="translate(${num(X)} ${num(Y)}) rotate(${turn})"/>` +
      `<path d="M${num(X - r * 0.68)} ${num(Y - r * 0.2)}A${num(r * 0.7)} ${num(r * 0.7)} 0 0 1 ${num(X - r * 0.1)} ${num(Y - r * 0.7)}" stroke="${p.w}" stroke-width="1.4" fill="none" stroke-linecap="round"/>`
    const sewn = (k: number) =>
      stroke(
        `M${num(x - 5.6)} ${num(2 * k)}Q${num(x)} ${num(-5.4 * k)} ${num(x + 5.6)} ${num(2 * k)}`,
        p,
      ) +
      stroke(
        `M${num(x - 3.2)} ${num(-3.3 * k)}L${num(x - 4.3)} ${num(-5.4 * k)}M${num(x)} ${num(-4 * k)}V${num(-6.4 * k)}M${num(x + 3.2)} ${num(-3.3 * k)}L${num(x + 4.3)} ${num(-5.4 * k)}`,
        p,
        1.5,
      )
    switch (kind) {
      case 'round':
        return button(7.6, 0)
      case 'dot':
        return button(6.8, 45)
      case 'tall':
        return button(6.6, 0)
      case 'star':
      case 'sparkle':
        return button(7.8, 45)
      // A bead: one glass ball, one light.
      case 'shine':
        return (
          c(X, Y, 6.8, p.ink) +
          c(X, Y + 1.4, 4.6, lch(0.42, 0.1, hue)) +
          c(X - 2.2, Y - 2.4, 2.3, p.w)
        )
      case 'arc':
        return sewn(1)
      case 'lid':
        return sewn(-1)
    }
    return undefined
  },
}

type Pupil = 'round' | 'slit' | 'bar'
/** Iris colour and pupil of each animal; brown and round for the rest. */
const IRIS: Record<string, readonly [number, number, number, Pupil?]> = {
  cat: [0.8, 0.17, 125, 'slit'],
  fox: [0.78, 0.15, 75, 'slit'],
  tiger: [0.84, 0.15, 95, 'slit'],
  lion: [0.76, 0.14, 75],
  'red panda': [0.55, 0.09, 50],
  owl: [0.86, 0.17, 88],
  frog: [0.82, 0.16, 85, 'bar'],
  octopus: [0.86, 0.13, 95, 'bar'],
  sheep: [0.78, 0.11, 80, 'bar'],
  penguin: [0.66, 0.12, 45],
  koala: [0.6, 0.09, 55],
  axolotl: [0.62, 0.13, 350],
  whale: [0.7, 0.1, 225],
  bat: [0.74, 0.13, 320],
  rabbit: [0.62, 0.12, 20],
  bee: [0.5, 0.06, 60],
  crab: [0.72, 0.13, 210],
}
/** Critters: the eyes each animal really has, big and wet. */
export const natural = (animal: string): OwnEyes => ({
  name: 'natural',
  draw(kind, x, [lx, ly], p) {
    const [l, ch, h, pupil = 'round'] = IRIS[animal] ?? [0.52, 0.08, 55]
    const open = (r: number) => {
      const X = x + lx * 0.5
      const Y = ly * 0.5
      return (
        c(x, 0, r + 1.2, p.ink) +
        c(x, 0, r, lch(l, ch, h)) +
        f(
          `M${num(x - r)} 0A${num(r)} ${num(r)} 0 0 1 ${num(x + r)} 0Q${num(x)} ${num(-r * 0.5)} ${num(x - r)} 0Z`,
          lch(l - 0.14, ch, h - 12),
        ) +
        (pupil === 'slit'
          ? e(X, Y, r * 0.42, r * 0.84, p.ink)
          : pupil === 'bar'
            ? e(X, Y, r * 0.78, r * 0.46, p.ink)
            : c(X, Y, r * 0.66, p.ink)) +
        c(x - r * 0.34, -r * 0.42, r * 0.33, p.w) +
        c(x + r * 0.4, r * 0.42, r * 0.16, p.w)
      )
    }
    switch (kind) {
      case 'round':
      case 'shine':
      case 'sparkle':
        return open(6.6)
      case 'dot':
      case 'star':
        return open(5.9)
      case 'tall':
        return open(6.2)
      case 'arc':
        return stroke(`M${num(x - 5.6)} 2.4Q${num(x)} -6.2 ${num(x + 5.6)} 2.4`, p, 3)
    }
    return undefined
  },
})
