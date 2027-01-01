import { createAvatar, type GroupMember, type LookOptions, type Style } from '@inlaylab/opaline'
import { STYLES as ALL, type StyleName } from '@inlaylab/opaline/all'
import { afterEach, expect, test } from 'vitest'

/** The props every wrapper accepts. `look` is a name here; each adapter maps it to its own input. */
export type Props = {
  seed: string
  size?: number
  src?: string
  alt?: string
  look?: StyleName
} & LookOptions

export type Adapter = {
  name: string
  /** Mounts the component and resolves with its root `[data-opaline]` element. */
  render(props: Props): Promise<HTMLElement>
  /** Applies new props and resolves with the (possibly new) root element. */
  update(root: HTMLElement, props: Props): Promise<HTMLElement>
  /** Server markup, then hydrates it in the page; rejects on a hydration mismatch. */
  ssr?(props: Props): Promise<{ html: string; hydrate(): Promise<HTMLElement> }>
  cleanup?(): void
}

export const STYLES: Record<StyleName, Style<any>> = ALL

// A real 1×1 PNG, and bytes that are not an image, so no test needs the network.
export const PIXEL =
  'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII='
export const BROKEN = 'data:image/png;base64,AAAA'

/** Core SVG for these props, as the browser would serialize it, with instance suffixes removed. */
export function expectedSvg(props: Props): string {
  const { src, alt, look = 'morph', ...options } = props
  ;(void src, alt)
  return serialize(createAvatar(STYLES[look], options).svg)
}

const serialize = (svg: string) => {
  const t = document.createElement('template')
  t.innerHTML = svg
  return stripInstance(t.innerHTML)
}
const stripInstance = (svg: string) => svg.replace(/(a[0-9a-z]{7}-[a-z0-9]+)-[\w-]+/g, '$1')
const svgOf = (root: HTMLElement) => root.querySelector('svg')!
const imgOf = (root: HTMLElement) => root.querySelector('img')
const gradientIds = (root: HTMLElement) => [...root.querySelectorAll('[id]')].map((e) => e.id)
const until = async (check: () => boolean, ms = 2000) => {
  const end = Date.now() + ms
  while (!check()) {
    if (Date.now() > end) throw new Error('condition not met in time')
    await new Promise((r) => requestAnimationFrame(r))
  }
}

/** The behavior every Opaline wrapper must share. */
export function runContract(adapter: Adapter): void {
  afterEach(() => {
    adapter.cleanup?.()
    document.body.innerHTML = ''
  })

  test(`${adapter.name}: markup parity with the core`, async () => {
    for (const look of ['morph', 'gradient', 'aura'] as const) {
      const props: Props = { seed: 'ada@inlay.dev', look, size: 48 }
      const root = await adapter.render(props)
      expect(stripInstance(svgOf(root).outerHTML)).toBe(expectedSvg(props))
      expect(root.style.width).toBe('48px')
      expect(root.style.height).toBe('48px')
    }
  })

  test(`${adapter.name}: every option reaches the core`, async () => {
    const props: Props = {
      seed: 'b',
      look: 'morph',
      expression: 'wink',
      backdrop: 'tint',
      family: 'petal',
      palette: 'cool',
      face: true,
    }
    const root = await adapter.render(props)
    expect(stripInstance(svgOf(root).outerHTML)).toBe(expectedSvg(props))
  })

  test(`${adapter.name}: alt names the avatar, no alt hides it`, async () => {
    const named = await adapter.render({ seed: 'a', alt: 'Ada Lovelace' })
    expect(named.getAttribute('role')).toBe('img')
    expect(named.getAttribute('aria-label')).toBe('Ada Lovelace')
    expect(named.hasAttribute('aria-hidden')).toBe(false)
    const plain = await adapter.render({ seed: 'b' })
    expect(plain.getAttribute('aria-hidden')).toBe('true')
    expect(plain.hasAttribute('role')).toBe(false)
  })

  test(`${adapter.name}: the root carries no input attributes`, async () => {
    // The seed is often an email; it must not leak into page markup through the root.
    const props: Props = {
      seed: 'ada@inlay.dev',
      alt: 'Ada',
      src: PIXEL,
      look: 'gradient',
      size: 48,
      palette: 'cool',
    }
    const root = await adapter.render(props)
    expect(root.hasAttribute('seed')).toBe(false)
    expect(root.hasAttribute('alt')).toBe(false)
    for (const name of Object.keys(props)) expect(root.hasAttribute(name)).toBe(false)
  })

  for (const look of [
    'gradient',
    'clay',
    'critters',
    'cosmos',
    'folk',
    'doodle',
    'moji',
    'inkwell',
    'isometric',
    'contour',
    'faces',
    'automata',
    'glass',
  ] as const)
    test(`${adapter.name}: instance ids differ for the same ${look} avatar`, async () => {
      const a = await adapter.render({ seed: 'same', look })
      const b = await adapter.render({ seed: 'same', look })
      const ids = [...gradientIds(a), ...gradientIds(b)]
      expect(ids.length).toBeGreaterThan(0)
      expect(new Set(ids).size).toBe(ids.length)
      expect(stripInstance(svgOf(a).outerHTML)).toBe(stripInstance(svgOf(b).outerHTML))
    })

  test(`${adapter.name}: clay options reach the core`, async () => {
    const props: Props = {
      seed: 'b',
      look: 'clay',
      body: 'twist',
      ears: 'bunny',
      eyes: 'wink',
      pattern: 'swirl',
    }
    const root = await adapter.render(props)
    expect(stripInstance(svgOf(root).outerHTML)).toBe(expectedSvg(props))
  })

  test(`${adapter.name}: plush and pip options reach the core`, async () => {
    for (const props of [
      { seed: 'b', look: 'plush', accessory: 'beret', expression: 'wink' },
      { seed: 'b', look: 'plush', accessory: 'glasses', palette: 'pastel', shape: 'squircle' },
      { seed: 'b', look: 'pip', form: 'heart', scheme: 'ink' },
      { seed: 'c', look: 'pip', form: 'drop', eyes: 'wink', pattern: 'dip' },
    ] as Props[]) {
      const root = await adapter.render(props)
      expect(stripInstance(svgOf(root).outerHTML)).toBe(expectedSvg(props))
    }
  })

  test(`${adapter.name}: 1.3 styles and options reach the core`, async () => {
    for (const props of [
      { seed: 'b', look: 'critters', animal: 'fox', finish: 'gummy' },
      { seed: 'b', look: 'critters', coat: 'palette', palette: 'cool', shape: 'circle' },
      { seed: 'b', look: 'cosmos', object: 'quasar', tone: 1 },
      { seed: 'b', look: 'cosmos', object: 'rocket', shape: 'squircle' },
      { seed: 'b', look: 'folk', scheme: 'sepia', shape: 'circle', expression: 'smug' },
      { seed: 'b', look: 'doodle', scheme: 'duotone', mood: 'attitude', shape: 'none' },
      { seed: 'b', look: 'gradient', form: 'bean', finish: 'gummy' },
      { seed: 'b', look: 'plush', material: 'flat', accessory: 'crown' },
    ] as Props[]) {
      const root = await adapter.render(props)
      expect(stripInstance(svgOf(root).outerHTML)).toBe(expectedSvg(props))
    }
  })

  test(`${adapter.name}: 1.4 styles and options reach the core`, async () => {
    for (const props of [
      { seed: 'b', look: 'moji', hair: 'cap', outfit: 'polka' },
      {
        seed: 'b',
        look: 'inkwell',
        glasses: 'round',
        prop: 'mug',
        mouth: 'wide',
        expression: 'calm',
      },
      { seed: 'b', look: 'isometric', body: 'house', topper: 'bow', pattern: 'dots', prop: 'gem' },
      { seed: 'b', look: 'contour', terrain: 'lakes', shape: 'circle' },
      // A Clay body means nothing to Isometric, which keeps its own.
      { seed: 'b', look: 'isometric', body: 'twist' },
    ] as Props[]) {
      const root = await adapter.render(props)
      expect(stripInstance(svgOf(root).outerHTML)).toBe(expectedSvg(props))
    }
  })

  test(`${adapter.name}: 1.5 styles and options reach the core`, async () => {
    for (const props of [
      {
        seed: 'b',
        look: 'faces',
        eyes: 'heart',
        brows: 'thick',
        moustache: 'brush',
        hair: 'curls',
      },
      { seed: 'b', look: 'faces', extra: 'glasses', mouth: 'grin', shape: 'circle' },
      {
        seed: 'b',
        look: 'automata',
        head: 'bell',
        antenna: 'dish',
        ears: 'headset',
        state: 'working',
      },
      { seed: 'b', look: 'automata', tone: 'deep', scheme: 'light', eyes: 'hearts' },
      { seed: 'b', look: 'glass', text: 'Northwind Labs', form: 'stained', card: 'gem' },
    ] as Props[]) {
      const root = await adapter.render(props)
      expect(stripInstance(svgOf(root).outerHTML)).toBe(expectedSvg(props))
    }
  })

  test(`${adapter.name}: 3.0 styles and options reach the core`, async () => {
    for (const props of [
      { seed: 'b', look: 'studio', hair: 'buns', glasses: 'round', skin: 'honey' },
      { seed: 'b', look: 'offset', haircolor: 'mate', print: 'waves' },
      { seed: 'b', look: 'crew', skin: 'cocoa', haircolor: 'auburn', beard: 'full' },
      { seed: 'b', look: 'sketch', extra: 'pencil', backdrop: 'tape' },
      { seed: 'b', look: 'halftone', backdrop: 'burst', eyes: 'star' },
      { seed: 'b', look: 'vapor', glasses: 'shutter', pattern: 'palms' },
      { seed: 'b', look: 'doodle', nose: 'button', extra: 'freckles' },
      { seed: 'b', look: 'pixel', hair: 'crest', variant: '8bit' },
      { seed: 'b', look: 'pixel', skin: 'sand', haircolor: 'copper' },
      { seed: 'b', look: 'folk', beard: 'goatee', hair: 'crest', outfit: 'muffler' },
      { seed: 'b', look: 'gradient', form: 'bean', shape: 'squircle' },
      { seed: 'b', look: 'initials', backdrop: 'band', text: 'Op' },
      { seed: 'b', look: 'cosmos', object: 'rocket', tone: 2, backdrop: 'night' },
      { seed: 'b', look: 'tiles', shape: 'circle' },
      { seed: 'b', look: 'massing', view: 'drone', material: 'brass', setting: 'night' },
      { seed: 'b', look: 'blueprint', view: 'quarter', finish: 'exploded' },
      { seed: 'b', look: 'guild', hero: 'owl', rank: 'gold', shape: 'squircle' },
      { seed: 'b', look: 'patches', motif: 'letters', text: 'Ada Lovelace', form: 'shield' },
      { seed: 'b', look: 'postage', mark: 'ring', card: 'oval', shape: 'square' },
      { seed: 'b', look: 'millefiori', scheme: 'rose', scale: 'fine' },
      { seed: 'b', look: 'paws', species: 'owl', coat: 'slate', mark: 'spots' },
      { seed: 'b', look: 'beaks', species: 'pelican', crest: 'fan', plumage: 'hue' },
      { seed: 'b', look: 'socks', eyes: 'buttons', knit: 'argyle', motion: 'idle' },
      { seed: 'b', look: 'mugs', form: 'teacup', drink: 'matcha', tone: 'pale' },
      { seed: 'b', look: 'automata', motion: 'idle', state: 'thinking', antenna: 'sprout' },
      { seed: 'b', look: 'morph', body: 'ghost', color: 'teal' },
      { seed: 'b', look: 'rovers', move: 'jet', limbs: 'wave' },
      { seed: 'b', look: 'sleeves', art: 'moon', vinyl: 'split', view: 'tucked' },
      { seed: 'b', look: 'beam', extra: 'plug', backdrop: 'sparks' },
      { seed: 'b', look: 'grain', scheme: 'walnut', texture: 'rings' },
      { seed: 'b', look: 'pockets', animal: 'sloth', material: 'denim', limbs: 'wave' },
      { seed: 'b', look: 'softies', animal: 'koala', pattern: 'halves' },
      { seed: 'b', look: 'minis', setting: 'books', outfit: 'raincoat' },
      { seed: 'b', look: 'skies', terrain: 'pines', scheme: 'aurora' },
      { seed: 'b', look: 'orbits', object: 'comet', prop: 'probe' },
      { seed: 'b', look: 'patio', view: 'stairs', plant: 'cactus' },
      { seed: 'b', look: 'impasto', texture: 'swirl', scheme: 'dusk' },
      { seed: 'b', look: 'botanical', pot: 'stripes', backdrop: 'sky' },
      { seed: 'b', look: 'pals', outfit: 'raincoat', setting: 'pond', prop: 'acorn' },
      { seed: 'b', look: 'origami', pattern: 'checks' },
      { seed: 'b', look: 'mascots', outfit: 'hoops' },
      { seed: 'b', look: 'peekers', view: 'ledge' },
      { seed: 'b', look: 'faces', skin: 'cocoa', haircolor: 'auburn' },
      { seed: 'b', look: 'lids', color: 'mint' },
      { seed: 'c', look: 'dinos', kind: 'sail', markings: 'spots' },
      { seed: 'd', look: 'reef', creature: 'turtle' },
      { seed: 'e', look: 'wings', wing: 'hooked', pattern: 'eyes' },
      { seed: 'f', look: 'rides', ride: 'bus', paint: 'stripe' },
    ] as Props[]) {
      const root = await adapter.render(props)
      expect(stripInstance(svgOf(root).outerHTML)).toBe(expectedSvg(props))
    }
  })

  test(`${adapter.name}: colour presets reach the core`, async () => {
    for (const props of [
      { seed: 'b', look: 'chibi', palette: 'earth' },
      { seed: 'b', look: 'lids', palette: 'gray' },
      { seed: 'b', look: 'mascots', palette: 'bold' },
    ] as Props[]) {
      const root = await adapter.render(props)
      expect(stripInstance(svgOf(root).outerHTML)).toBe(expectedSvg(props))
    }
  })

  test(`${adapter.name}: status draws the badge and names it`, async () => {
    const props: Props = { seed: 'a', alt: 'Ada', status: 'away' }
    const root = await adapter.render(props)
    expect(root.getAttribute('aria-label')).toBe('Ada (away)')
    expect(stripInstance(svgOf(root).outerHTML)).toBe(expectedSvg(props))
    expect(svgOf(root).outerHTML).toContain('#f0a020')
  })

  test(`${adapter.name}: initials with shape and text reach the core`, async () => {
    for (const props of [
      { seed: 'ada.lovelace@inlay.dev', look: 'initials', shape: 'square' },
      { seed: 'b', look: 'initials', shape: 'squircle', text: 'Op', palette: 'pastel' },
    ] as Props[]) {
      const root = await adapter.render(props)
      expect(stripInstance(svgOf(root).outerHTML)).toBe(expectedSvg(props))
    }
  })

  test(`${adapter.name}: shape reaches the core on every style`, async () => {
    for (const look of ['morph', 'clay', 'aura'] as const) {
      const props: Props = { seed: 'b', look, shape: 'squircle' }
      const root = await adapter.render(props)
      expect(stripInstance(svgOf(root).outerHTML)).toBe(expectedSvg(props))
    }
  })

  test(`${adapter.name}: a failed src keeps the svg`, async () => {
    const root = await adapter.render({ seed: 'a', src: BROKEN, alt: 'A' })
    await new Promise((r) => setTimeout(r, 300))
    expect(svgOf(root)).toBeTruthy()
    expect(imgOf(root)?.hidden ?? true).toBe(true)
  })

  test(`${adapter.name}: a loaded image shows`, async () => {
    const root = await adapter.render({ seed: 'a', src: PIXEL })
    await until(() => imgOf(root)?.hidden === false)
    expect(imgOf(root)!.getAttribute('alt')).toBe('')
    expect(svgOf(root)).toBeTruthy()
  })

  test(`${adapter.name}: src change resets the photo`, async () => {
    let root = await adapter.render({ seed: 'a', src: BROKEN })
    await new Promise((r) => setTimeout(r, 300))
    root = await adapter.update(root, { seed: 'a', src: PIXEL })
    await until(() => imgOf(root)?.hidden === false)
  })

  test(`${adapter.name}: updates on change`, async () => {
    let root = await adapter.render({ seed: 'one' })
    const before = stripInstance(svgOf(root).outerHTML)
    root = await adapter.update(root, { seed: 'two' })
    expect(stripInstance(svgOf(root).outerHTML)).not.toBe(before)
    expect(stripInstance(svgOf(root).outerHTML)).toBe(expectedSvg({ seed: 'two' }))
    root = await adapter.update(root, { seed: 'two', src: PIXEL })
    await until(() => imgOf(root)?.hidden === false)
  })

  if (adapter.ssr) {
    const ssr = adapter.ssr
    test(`${adapter.name}: server markup hydrates without changes`, async () => {
      const { html, hydrate } = await ssr({
        seed: 'ada@inlay.dev',
        look: 'gradient',
        src: PIXEL,
        alt: 'Ada',
      })
      expect(html).toContain('<svg')
      expect(html).toMatch(/<img[^>]*hidden/)
      const root = await hydrate()
      expect(root.getAttribute('aria-label')).toBe('Ada')
      await until(() => imgOf(root)?.hidden === false)
    })
  }
}

/** The props every avatar group accepts. Members are seeds or `{ seed, src, alt }`. */
export type GroupProps = {
  members: GroupMember[]
  max?: number
  size?: number
  alt?: string
  look?: NonNullable<Props['look']>
} & LookOptions

export type GroupAdapter = {
  name: string
  /** False where avatars are the caller's own children and carry their own options. */
  styleOptions?: false
  /** Mounts the group and resolves with its root `[data-opaline-group]` element. */
  render(props: GroupProps): Promise<HTMLElement>
  cleanup?(): void
}

const membersOf = (root: HTMLElement) => [
  ...root.querySelectorAll<HTMLElement>('[data-opaline-member]'),
]
const moreOf = (root: HTMLElement) => root.querySelector<HTMLElement>('[data-opaline-more]')

/** The behavior every Opaline avatar group must share. */
export function runGroupContract(adapter: GroupAdapter): void {
  afterEach(() => {
    adapter.cleanup?.()
    document.body.innerHTML = ''
  })

  const people: GroupMember[] = ['ada', 'grace', 'linus', 'margaret', 'alan']

  test(`${adapter.name} group: shows max avatars, then a +N chip`, async () => {
    const root = await adapter.render({ members: people, max: 3, size: 40, look: 'clay' })
    const members = membersOf(root)
    expect(members).toHaveLength(3)
    members.forEach((m, i) =>
      expect(stripInstance(svgOf(m).outerHTML)).toBe(
        expectedSvg({ seed: people[i] as string, look: 'clay', size: 40 }),
      ),
    )
    const more = moreOf(root)!
    expect(more.textContent!.trim()).toBe('+2')
    expect(more.getAttribute('role')).toBe('img')
    expect(more.getAttribute('aria-label')).toBe('2 more')
    expect(more.getBoundingClientRect().width).toBeCloseTo(40, 0)
  })

  if (adapter.styleOptions !== false)
    test(`${adapter.name} group: style options reach every member`, async () => {
      for (const props of [
        { look: 'folk', shape: 'none', scheme: 'sepia' },
        { look: 'critters', animal: 'fox', coat: 'palette' },
        { look: 'isometric', body: 'house', topper: 'bow' },
      ] as Omit<GroupProps, 'members'>[]) {
        const root = await adapter.render({ members: people, size: 40, ...props })
        membersOf(root).forEach((m, i) =>
          expect(stripInstance(svgOf(m).outerHTML)).toBe(
            expectedSvg({ ...props, seed: people[i] as string, size: 40 }),
          ),
        )
      }
    })

  test(`${adapter.name} group: everyone and no chip without max`, async () => {
    const root = await adapter.render({ members: people })
    expect(membersOf(root)).toHaveLength(5)
    expect(moreOf(root)).toBeNull()
  })

  test(`${adapter.name} group: alt names the group`, async () => {
    const root = await adapter.render({ members: people, alt: 'Project members' })
    expect(root.getAttribute('role')).toBe('group')
    expect(root.getAttribute('aria-label')).toBe('Project members')
  })

  test(`${adapter.name} group: member photos and names reach each avatar`, async () => {
    const root = await adapter.render({
      members: [{ seed: 'ada', src: PIXEL, alt: 'Ada Lovelace' }, 'grace'],
    })
    const [first, second] = membersOf(root).map((m) =>
      m.querySelector<HTMLElement>('[data-opaline]')!,
    )
    expect(first!.getAttribute('aria-label')).toBe('Ada Lovelace')
    await until(() => imgOf(first!)?.hidden === false)
    expect(second!.getAttribute('aria-hidden')).toBe('true')
    expect(imgOf(second!)).toBeNull()
  })

  test(`${adapter.name} group: members keep their own status`, async () => {
    const root = await adapter.render({
      members: [{ seed: 'ada', alt: 'Ada', status: 'busy' }, 'grace'],
    })
    const [first, second] = membersOf(root).map((m) =>
      m.querySelector<HTMLElement>('[data-opaline]')!,
    )
    expect(first!.getAttribute('aria-label')).toBe('Ada (busy)')
    expect(svgOf(first!).outerHTML).toContain('#e0453a')
    expect(svgOf(second!).outerHTML).not.toContain('#e0453a')
  })

  test(`${adapter.name} group: avatars overlap and options reach the core`, async () => {
    const root = await adapter.render({
      members: ['same', 'same'],
      size: 48,
      look: 'initials',
      shape: 'squircle',
      palette: 'pastel',
    })
    const [a, b] = membersOf(root)
    expect(getComputedStyle(a!).marginLeft).toBe('0px')
    expect(getComputedStyle(b!).marginLeft).toBe('-12px')
    expect(getComputedStyle(b!).borderRadius).toBe('38%')
    const expected = expectedSvg({
      seed: 'same',
      look: 'initials',
      shape: 'squircle',
      palette: 'pastel',
      size: 48,
    })
    expect(stripInstance(svgOf(a!).outerHTML)).toBe(expected)
    // The same seed twice still gets its own gradient IDs.
    const ids = gradientIds(root)
    expect(ids.length).toBeGreaterThan(0)
    expect(new Set(ids).size).toBe(ids.length)
  })
}
