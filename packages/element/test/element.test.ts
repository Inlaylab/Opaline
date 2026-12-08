import { runContract, runGroupContract, type Props } from '@inlaylab/opaline-contract'
import { expect, test } from 'vitest'
import '../src/index.ts'

const setProps = (host: HTMLElement, props: Props) => {
  for (const a of [...host.attributes]) host.removeAttribute(a.name)
  for (const [k, v] of Object.entries(props)) if (v !== undefined) host.setAttribute(k, String(v))
}

runContract({
  name: 'element',
  async render(props) {
    const host = document.createElement('opaline-avatar')
    setProps(host, props)
    document.body.append(host)
    return host.querySelector<HTMLElement>('[data-opaline]')!
  },
  async update(root, props) {
    const host = root.closest('opaline-avatar') as HTMLElement
    setProps(host, props)
    return host.querySelector<HTMLElement>('[data-opaline]')!
  },
})

test('element: upgrades with one render, not one per attribute', async () => {
  const renders: MutationRecord[] = []
  const observer = new MutationObserver((records) =>
    renders.push(...records.filter((r) => (r.target as Element).localName === 'opaline-avatar')),
  )
  observer.observe(document.body, { childList: true, subtree: true })
  document.body.innerHTML =
    '<opaline-avatar seed="a" look="gradient" size="48" palette="cool"></opaline-avatar>'
  await new Promise((r) => setTimeout(r))
  observer.disconnect()
  expect(renders).toHaveLength(1)
})

test('element: unknown look falls back to morph', () => {
  document.body.innerHTML = '<opaline-avatar seed="a" look="constructor"></opaline-avatar>'
  expect(document.querySelector('opaline-avatar svg')).toBeTruthy()
})

test('element: unknown clay attribute values fall back without throwing', () => {
  const strip = (s: string) => s.replace(/a[0-9a-z]{7}-[a-z0-9]+(-[\w-]+)?/g, 'ID')
  const make = (attrs: string) => {
    const host = document.createElement('div')
    host.innerHTML = `<opaline-avatar seed="a" look="clay" ${attrs}></opaline-avatar>`
    document.body.append(host)
    const svg = host.querySelector('svg')!.outerHTML
    host.remove()
    return strip(svg)
  }
  expect(make('finish="shiny" body="cat" ears="dog"')).toBe(make(''))
})

test('element: an empty tone lets the seed pick the theme', () => {
  const make = (attrs: string) => {
    const host = document.createElement('div')
    host.innerHTML = `<opaline-avatar seed="a" look="cosmos" ${attrs}></opaline-avatar>`
    document.body.append(host)
    const svg = host.querySelector('svg')!.outerHTML
    host.remove()
    return svg.replace(/a[0-9a-z]{7}-[a-z0-9]+(-[\w-]+)?/g, 'ID')
  }
  // Seed "a" draws tone 1, so an empty attribute read as 0 would differ.
  expect(make('tone=""')).toBe(make(''))
  expect(make('tone="0"')).not.toBe(make(''))
})

test('element: a word tone reaches Automata', () => {
  const tone = (attrs: string) => {
    const host = document.createElement('div')
    host.innerHTML = `<opaline-avatar seed="a" look="automata" ${attrs}></opaline-avatar>`
    document.body.append(host)
    const svg = host.querySelector('svg')!.outerHTML
    host.remove()
    return svg.replace(/a[0-9a-z]{7}-[a-z0-9]+(-[\w-]+)?/g, 'ID')
  }
  expect(tone('tone="pro"')).not.toBe(tone('tone="friendly"'))
})

runGroupContract({
  name: 'element',
  styleOptions: false,
  async render({ members, ...props }) {
    const group = document.createElement('opaline-avatar-group')
    for (const [k, v] of Object.entries(props))
      if (v !== undefined) group.setAttribute(k, String(v))
    for (const m of members) {
      const kid = document.createElement('opaline-avatar')
      const { seed, src, alt, status } =
        typeof m === 'object' ? m : { seed: m, src: undefined, alt: undefined, status: undefined }
      kid.setAttribute('seed', String(seed ?? ''))
      if (src) kid.setAttribute('src', src)
      if (alt) kid.setAttribute('alt', alt)
      if (status) kid.setAttribute('status', status)
      group.append(kid)
    }
    document.body.append(group)
    return group
  },
})

const settle = () => new Promise((r) => setTimeout(r))
const shown = (group: Element) =>
  [...group.querySelectorAll<HTMLElement>('opaline-avatar')].filter(
    (a) => a.style.display !== 'none',
  )

test('element group: children added later are laid out again', async () => {
  document.body.innerHTML =
    '<opaline-avatar-group max="2"><opaline-avatar seed="a"></opaline-avatar></opaline-avatar-group>'
  const group = document.querySelector('opaline-avatar-group')!
  expect(group.querySelector('[data-opaline-more]')).toBeNull()
  for (const seed of ['b', 'c', 'd']) {
    const kid = document.createElement('opaline-avatar')
    kid.setAttribute('seed', seed)
    group.append(kid)
  }
  await settle()
  expect(shown(group)).toHaveLength(2)
  expect(group.querySelector('[data-opaline-more]')!.textContent).toBe('+2')
  expect(group.lastElementChild!.hasAttribute('data-opaline-more')).toBe(true)
  group.setAttribute('max', '10')
  expect(shown(group)).toHaveLength(4)
  expect(group.querySelector('[data-opaline-more]')).toBeNull()
})

test('element group: shared attributes are defaults; a child keeps its own', () => {
  document.body.innerHTML = `<opaline-avatar-group look="initials" size="32" palette="pastel">
    <opaline-avatar seed="ada lovelace"></opaline-avatar>
    <opaline-avatar seed="grace" look="clay" size="48"></opaline-avatar>
  </opaline-avatar-group>`
  const group = document.querySelector('opaline-avatar-group')!
  const [a, b] = group.querySelectorAll('opaline-avatar')
  expect(a!.getAttribute('look')).toBe('initials')
  expect(a!.getAttribute('size')).toBe('32')
  expect(a!.querySelector('text')!.textContent).toBe('AL')
  expect(b!.getAttribute('look')).toBe('clay')
  expect(b!.getAttribute('size')).toBe('48')
  expect(b!.getAttribute('palette')).toBe('pastel')
  // Changing or removing a group default follows through to the children that took it.
  group.setAttribute('look', 'aura')
  expect(a!.getAttribute('look')).toBe('aura')
  expect(b!.getAttribute('look')).toBe('clay')
  group.removeAttribute('palette')
  expect(a!.hasAttribute('palette')).toBe(false)
  expect(b!.hasAttribute('palette')).toBe(false)
})
