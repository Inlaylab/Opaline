import { createAvatar } from '@inlaylab/opaline'
import { clay } from '@inlaylab/opaline/clay'
import { pixel } from '@inlaylab/opaline/pixel'
import { expect, test } from 'vitest'
import { register } from '../src/core.ts'

// The slim entry registers no style itself: the page holds only what it passes to `register`.
const mount = (attrs: Record<string, string>) => {
  const host = document.createElement('opaline-avatar')
  for (const [k, v] of Object.entries(attrs)) host.setAttribute(k, v)
  document.body.append(host)
  return host
}
// Instance suffixes differ per element; everything else must match the core.
const svg = (host: Element) =>
  host.querySelector('svg')?.outerHTML.replace(/(a[0-9a-z]{7}-[a-z0-9]+)-[\w-]+/g, '$1')

test('element/core: draws nothing until a style is registered', () => {
  const host = mount({ seed: 'ada', look: 'clay' })
  expect(host.innerHTML).toBe('')
  host.remove()
})

test('element/core: register draws avatars already on the page', () => {
  const host = mount({ seed: 'ada', look: 'clay', size: '48' })
  register(clay)
  expect(svg(host)).toBe(
    svg(
      Object.assign(document.createElement('div'), {
        innerHTML: createAvatar(clay, { seed: 'ada', size: 48 }).svg,
      }),
    ),
  )
  host.remove()
})

test('element/core: an unregistered look falls back to a registered style, not morph', () => {
  register(pixel)
  const host = mount({ seed: 'ada', look: 'morph' })
  expect(host.querySelector('svg')).toBeTruthy()
  // Clay was registered first, so it is the fallback when Morph is missing.
  expect(svg(host)).toBe(
    svg(
      Object.assign(document.createElement('div'), {
        innerHTML: createAvatar(clay, { seed: 'ada' }).svg,
      }),
    ),
  )
  host.remove()
})

test('element/core: a style registered under a name that is taken replaces it', () => {
  register(clay)
  const host = mount({ seed: 'ada', look: 'clay' })
  const before = svg(host)
  register({ ...pixel, name: 'clay' })
  expect(svg(host)).not.toBe(before)
  register(clay)
  expect(svg(host)).toBe(before)
  host.remove()
})
