import { createAvatar, type Style } from '@inlaylab/opaline'
import { gradient } from '@inlaylab/opaline/gradient'

/** Options for a face in a crowd of mixed styles: round wherever the style can be. */
export const inCrowd = (style: Style<any>) =>
  (style.options?.shape as readonly string[] | undefined)?.includes('circle')
    ? { shape: 'circle' }
    : {}

/**
 * The hue the site's chrome takes for a seed. Most styles report their own; the rest take the hue
 * Gradient gives the same name.
 */
export function hueOf(json: Record<string, unknown>, seed: string): number {
  return typeof json.hue === 'number'
    ? json.hue
    : (createAvatar(gradient, { seed }).toJSON().hue as number)
}

/**
 * The site's own accent follows a seed's hue, but never lands in violet: that range maps to the
 * nearest blue or pink. Avatars keep their true hue; only the page chrome uses this.
 */
export function siteHue(h: number): number {
  if (h < 275 || h > 335) return h
  return h < 305 ? 265 : 345
}

/** Eases the page accent to a seed's hue. */
export const paintHue = (h: number) =>
  document.documentElement.style.setProperty('--hue', String(siteHue(Math.round(h))))

/** Swaps an element's avatar, cross-fading where motion is allowed. */
export function swap(el: Element, svg: string): void {
  if (el.innerHTML === svg) return
  el.innerHTML = svg
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches)
    el.firstElementChild?.animate([{ opacity: 0.25 }, { opacity: 1 }], {
      duration: 220,
      easing: 'ease-out',
    })
}

/** Runs `fn` at most once per animation frame, with the latest arguments. */
export function perFrame<A extends unknown[]>(fn: (...a: A) => void): (...a: A) => void {
  let queued: A | null = null
  return (...a) => {
    if (!queued) requestAnimationFrame(() => (fn(...queued!), (queued = null)))
    queued = a
  }
}

/**
 * Runs jobs in animation frames, a few milliseconds of work per frame, so a long list of redraws
 * never blocks typing. `clear` drops the jobs a newer change has made stale.
 */
export function frameQueue(budget = 6) {
  let jobs: (() => void)[] = []
  let queued = false
  const run = () => {
    const end = performance.now() + budget
    while (jobs.length && performance.now() < end) jobs.shift()!()
    queued = jobs.length > 0
    if (queued) requestAnimationFrame(run)
  }
  return {
    add(job: () => void) {
      jobs.push(job)
      if (!queued) ((queued = true), requestAnimationFrame(run))
    },
    clear() {
      jobs = []
    },
  }
}

export type Picks = Record<string, string | number | boolean>

/** Each option a style reads, with its values, `palette` last so its own parts lead. */
export function optionList(style: Style<any>): [string, readonly (string | number | boolean)[]][] {
  const all = Object.entries(style.options ?? {})
  return [...all.filter(([k]) => k !== 'palette'), ...all.filter(([k]) => k === 'palette')]
}

/**
 * A style page's meta description: its blurb, then as many of its options as fit in 160 characters.
 */
export function describe(blurb: string, options: readonly string[]): string {
  for (let n = options.length; n > 0; n--) {
    const more = n < options.length ? ' and more' : ''
    const text = `${blurb} Options: ${options.slice(0, n).join(', ')}${more}.`
    if (text.length <= 160) return text
  }
  return blurb
}

/** Reads `name` from a query string back into the type the style lists for it. */
export function readPick(
  style: Style<any>,
  name: string,
  raw: string | null,
): string | number | boolean | undefined {
  if (raw === null) return undefined
  return style.options?.[name]?.find((v) => String(v) === raw)
}

/** A JS string literal: safe inside `{…}` in JSX and Svelte, whatever the seed holds. */
const js = (v: string) => JSON.stringify(v)
/** Single-quoted literal for expressions inside a double-quoted attribute, so the example avoids &quot;. */
const jsq = (v: string) =>
  `'${JSON.stringify(v).slice(1, -1).replace(/\\"/g, '"').replace(/'/g, "\\'")}'`
/** Escapes text for a double-quoted HTML attribute. */
const html = (v: string) => v.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
/** One attribute per pick: strings as plain attributes, numbers and booleans bound as expressions. */
const attrs = (picks: Picks, bound: (k: string, v: string) => string) =>
  Object.entries(picks)
    .map(([k, v]) => ' ' + (typeof v === 'string' ? `${k}="${html(v)}"` : bound(k, String(v))))
    .join('')

/**
 * Ready-to-paste code for a style and a set of picks, by framework. With a `seed` the code holds that
 * exact name, escaped for each framework; without one it reads `user.id`.
 */
export function snippets(id: string, picks: Picks, seed?: string): [string, string, string][] {
  const imp = `import { ${id} } from '@inlaylab/opaline/${id}'`
  const jsx = attrs(picks, (k, v) => `${k}={${v}}`)
  const seedJsx = seed === undefined ? '{user.id}' : `{${js(seed)}}`
  const seedVue = seed === undefined ? 'user.id' : html(jsq(seed))
  const seedNg = seed === undefined ? 'user.id' : html(jsq(seed)).replace(/[`\\$]/g, '\\$&')
  return [
    [
      'react',
      'React',
      `import { Avatar } from '@inlaylab/opaline-react'\n${imp}\n\n<Avatar seed=${seedJsx} look={${id}}${jsx} />`,
    ],
    [
      'vue',
      'Vue',
      `<script setup>\nimport { Avatar } from '@inlaylab/opaline-vue'\n${imp}\n</script>\n\n<template>\n  <Avatar :seed="${seedVue}" :look="${id}"${attrs(picks, (k, v) => `:${k}="${v}"`)} />\n</template>`,
    ],
    [
      'svelte',
      'Svelte',
      `<script>\n  import { Avatar } from '@inlaylab/opaline-svelte'\n  ${imp}\n</script>\n\n<Avatar seed=${seedJsx} look={${id}}${jsx} />`,
    ],
    [
      'angular',
      'Angular',
      `import { Component } from '@angular/core'\nimport { OpalineAvatar } from '@inlaylab/opaline-angular'\n${imp}\n\n@Component({\n  selector: 'app-user-avatar',\n  imports: [OpalineAvatar],\n  template: \`\n    <op-avatar [seed]="${seedNg}" [look]="${id}"${attrs(picks, (k, v) => `[${k}]="${v}"`)} />\n  \`,\n})\nexport class UserAvatar {\n  protected readonly ${id} = ${id}\n}`,
    ],
    [
      'element',
      'HTML',
      `<script type="module">import '@inlaylab/opaline-element'</script>\n\n<opaline-avatar seed="${html(seed ?? 'ada')}" look="${id}"${Object.entries(
        picks,
      )
        .map(([k, v]) => ` ${k}="${html(String(v))}"`)
        .join('')}></opaline-avatar>`,
    ],
    [
      'core',
      'Core',
      `import { createAvatar } from '@inlaylab/opaline'\n${imp}\n\ncreateAvatar(${id}, ${
        seed === undefined
          ? `{ seed: user.id${Object.entries(picks)
              .map(([k, v]) => `, ${k}: ${JSON.stringify(v)}`)
              .join('')} }`
          : JSON.stringify({ seed, ...picks }, null, 2)
      }).svg`,
    ],
  ]
}

/** Groups whose styles draw a figure: on a colour tile it stands free, without its own ground. */
const FIGURES = new Set(['people', 'crafted', 'animals', 'creatures', 'robots', 'faces'])
/** Styles whose shape is the body itself: without it only the eyes and mouth would be left. */
const BODY_IS_SHAPE = new Set(['doodle', 'reel'])
/** Options for a face on a colour tile: a figure drops its own ground where the style allows it. */
export const onTile = (style: Style<any>, group: string) =>
  FIGURES.has(group) &&
  !BODY_IS_SHAPE.has(style.name) &&
  (style.options?.shape as readonly string[] | undefined)?.includes('none')
    ? { shape: 'none' }
    : {}

/** One name per card, so a wall of styles shows many people and many colours. */

/** The fan on the home page, the README cover and the share card: one style from each of the nine families. */
export const HAND = [
  'millefiori',
  'peekers',
  'rovers',
  'moji',
  'pockets',
  'cosmos',
  'inkwell',
  'morph',
  'initials',
]

/** The face each style shows on its gallery card, picked by eye from the card seeds. */
export const COVER: Record<string, string> = {
  folk: 'Olu',
  moji: 'Priya',
  faces: 'Grace',
  lids: 'Priya',
  chibi: 'Priya',
  crew: 'Noor',
  studio: 'Theo',
  vapor: 'Søren',
  pixel: 'Ada',
  monoline: 'Ada',
  inkwell: 'Priya',
  halftone: 'Omar',
  offset: 'Mateo',
  sketch: 'Mira',
  critters: 'Aiko',
  plush: 'Mateo',
  origami: 'Lena',
  pals: 'Grace',
  mascots: 'Hana',
  peekers: 'Linus',
  botanical: 'Olu',
  snacks: 'Ada',
  clay: 'Mateo',
  automata: 'Hana',
  rovers: 'Mateo',
  isometric: 'Grace',
  morph: 'Noor',
  gradient: 'Priya',
  pip: 'Ada',
  shapelings: 'Hana',
  beam: 'Kofi',
  doodle: 'Søren',
  grain: 'Aiko',
  reel: 'Lena',
  initials: 'Kofi',
  glass: 'Mateo',
  aura: 'Olu',
  tiles: 'Aiko',
  blueprint: 'Olu',
  cosmos: 'Grace',
  contour: 'Zoë',
  massing: 'Priya',
  guild: 'Kofi',
  patches: 'Ada',
  postage: 'Grace',
  millefiori: 'Noor',
  paws: 'Iris',
  beaks: 'Mateo',
  socks: 'Hana',
  mugs: 'Ada',
  sleeves: 'Hana',
  patio: 'Priya',
  impasto: 'Kofi',
  dinos: 'Theo',
  reef: 'Lena',
  wings: 'Iris',
  rides: 'Omar',
  pockets: 'Kofi',
  softies: 'Mateo',
  minis: 'Hana',
  skies: 'Kofi',
  orbits: 'Aiko',
}
