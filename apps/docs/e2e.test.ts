import type { ChildProcess } from 'node:child_process'
import { readdirSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { createAvatar } from '@inlaylab/opaline'
import { clay } from '@inlaylab/opaline/clay'
import { gradient } from '@inlaylab/opaline/gradient'
import { initials } from '@inlaylab/opaline/initials'
import { moji } from '@inlaylab/opaline/moji'
import { inkwell } from '@inlaylab/opaline/inkwell'
import { isometric } from '@inlaylab/opaline/isometric'
import { contour } from '@inlaylab/opaline/contour'
import { faces } from '@inlaylab/opaline/faces'
import { automata } from '@inlaylab/opaline/automata'
import { beasties } from '@inlaylab/opaline/beasties'
import { glass } from '@inlaylab/opaline/glass'
import { HERO_KINDS, RANGES, STYLE_INFO } from './src/data/styles'
import { morph } from '@inlaylab/opaline/morph'
import { chromium, type Browser, type BrowserContextOptions } from 'playwright'
import { afterAll, beforeAll, expect, test } from 'vitest'
import { runSync, startServer, stopServer } from '../../tools/spawn-server.ts'

const cwd = fileURLToPath(new URL('.', import.meta.url))
const PORT = 4320
const URL_ = `http://localhost:${PORT}/Opaline/`
const PG = `${URL_}playground/`
let server: ChildProcess
let browser: Browser

// Astro runs preview as a daemon: stop any earlier one so the test never hits a stale build.
const stopPreview = () =>
  runSync('pnpm', ['exec', 'astro', 'preview', 'stop'], { cwd, stdio: 'ignore' })

beforeAll(async () => {
  stopPreview()
  server = startServer('pnpm', ['exec', 'astro', 'preview', '--port', String(PORT)], {
    cwd,
    stdio: 'ignore',
  })
  const end = Date.now() + 30_000
  for (;;) {
    try {
      if ((await fetch(URL_)).ok) break
    } catch {}
    if (Date.now() > end) throw new Error('preview did not start')
    await new Promise((r) => setTimeout(r, 250))
  }
  browser = await chromium.launch()
})

afterAll(async () => {
  await browser?.close()
  stopServer(server)
  stopPreview()
})

// Tests never touch the network: outside requests (the Google Fonts stylesheet) would make every
// page load wait on the internet, which is slow or blocked on some machines.
async function newContext(options?: BrowserContextOptions) {
  const ctx = await browser.newContext(options)
  await ctx.route(
    (url) => url.hostname !== 'localhost',
    (route) => route.abort(),
  )
  return ctx
}
const newPage = async (options?: BrowserContextOptions) => (await newContext(options)).newPage()

/** Clicks a playground radio (style card, palette swatch or segment) the way a person would. */
const pick = (page: import('playwright').Page, name: string, value: string) =>
  page.locator(`label:has(> input[name="pg-${name}"][value="${value}"])`).click()
const picked = (page: import('playwright').Page, name: string) =>
  page.locator(`input[name="pg-${name}"]:checked`).inputValue()

const strip = (svg: string) => svg.replace(/a[0-9a-z]{7}-/g, 'ID-')

test('the playground shows the core output for the chosen options', async () => {
  const page = await newPage()
  await page.goto(PG)
  await page.fill('#pg-seed', 'grace@inlay.dev')
  await pick(page, 'style', 'clay')
  await pick(page, 'finish', 'gloss')
  const svg = await page
    .locator('#pg-preview svg')
    .first()
    .evaluate((e) => e.outerHTML)
  const expected = createAvatar(clay, { seed: 'grace@inlay.dev', finish: 'gloss', size: 176 }).svg
  // Compare after serializing the expected markup in the page, the same way the preview is.
  const serialized = await page.evaluate((s) => {
    const t = document.createElement('template')
    t.innerHTML = s
    return t.innerHTML
  }, expected)
  expect(strip(svg)).toBe(strip(serialized))
})

async function previewMatches(page: import('playwright').Page, expected: string) {
  const svg = await page
    .locator('#pg-preview svg')
    .first()
    .evaluate((e) => e.outerHTML)
  const serialized = await page.evaluate((s) => {
    const t = document.createElement('template')
    t.innerHTML = s
    return t.innerHTML
  }, expected)
  expect(strip(svg)).toBe(strip(serialized))
}

test('the playground draws initials with a shape and custom text', async () => {
  const page = await newPage()
  await page.goto(PG)
  await page.fill('#pg-seed', 'grace hopper')
  await pick(page, 'style', 'initials')
  await pick(page, 'shape', 'square')
  await previewMatches(
    page,
    createAvatar(initials, { seed: 'grace hopper', shape: 'square', size: 176 }).svg,
  )
  await page.fill('#pg-text', 'Op')
  await previewMatches(
    page,
    createAvatar(initials, { seed: 'grace hopper', shape: 'square', text: 'Op', size: 176 }).svg,
  )
  expect(await page.locator('#pg-code').textContent()).toContain('"text": "Op"')
})

test('every style offers every shape', async () => {
  const page = await newPage()
  await page.goto(PG)
  await pick(page, 'style', 'morph')
  expect(await page.locator('#pg-shape-field').isVisible()).toBe(true)
  expect(await page.locator('#pg-shape-field label:visible').allTextContents()).toEqual([
    'None',
    'circle',
    'squircle',
    'square',
  ])
  await pick(page, 'shape', 'squircle')
  await previewMatches(
    page,
    createAvatar(morph, { seed: 'Starfire', shape: 'squircle', size: 176 }).svg,
  )
  await pick(page, 'style', 'aura')
  expect(await page.locator('#pg-shape-default').textContent()).toBe('Circle')
  // Folk and Doodle sit on a square tile by default and can drop it.
  await pick(page, 'style', 'folk')
  expect(await page.locator('#pg-shape-default').textContent()).toBe('Square')
  expect(await page.locator('#pg-shape-none').isVisible()).toBe(true)
})

test('the playground draws every 1.4 style with its options', async () => {
  const page = await newPage()
  for (const [style, id, group, option, value] of [
    [moji, 'moji', 'mhair', 'hair', 'cap'],
    [moji, 'moji', 'outfit', 'outfit', 'polka'],
    [inkwell, 'inkwell', 'iprop', 'prop', 'mug'],
    [inkwell, 'inkwell', 'glasses', 'glasses', 'round'],
    [isometric, 'isometric', 'topper', 'topper', 'bow'],
    [isometric, 'isometric', 'ibody', 'body', 'house'],
    [contour, 'contour', 'terrain', 'terrain', 'lakes'],
  ] as const) {
    await page.goto(`${PG}?seed=ada&style=${id}`)
    await pick(page, group, value)
    await previewMatches(
      page,
      createAvatar(style as never, { seed: 'ada', [option]: value, size: 176 } as never).svg,
    )
    expect(await page.locator('#pg-code').textContent()).toContain(`"${option}": "${value}"`)
    // The link holds the value, and opening it brings the value back.
    const url = page.url()
    expect(url).toContain(`${group}=${value}`)
    await page.goto(url)
    expect(await picked(page, group)).toBe(value)
    expect(await page.textContent('#pg-caption')).not.toContain('undefined')
    expect(
      await page.evaluate(() => document.documentElement.style.getPropertyValue('--hue')),
    ).toMatch(/^\d/)
  }
})

test('a 1.4 style hides the controls it does not read', async () => {
  const page = await newPage()
  await page.goto(`${PG}?style=contour`)
  for (const f of ['finish', 'expression', 'face', 'mhair', 'scheme'])
    expect(await page.locator(`#pg-${f}-field`).isVisible(), f).toBe(false)
  await pick(page, 'style', 'moji')
  expect(await page.locator('#pg-cast-field').isVisible()).toBe(true)
  expect(await page.locator('#pg-palette-field').isVisible()).toBe(false)
  expect(await page.locator('#pg-shape-default').textContent()).toBe('Circle')
})

test('each 1.4 style page draws every value of what it is known for', async () => {
  const page = await newPage()
  for (const id of [
    'moji',
    'inkwell',
    'isometric',
    'contour',
    'faces',
    'automata',
    'beasties',
    'glass',
  ]) {
    await page.goto(`${URL_}styles/${id}/`)
    const { option, values } = RANGES[id]!
    expect(await page.locator(`[data-opt="${option}"]`).count()).toBe(values.length)
    expect(await page.locator(`[data-opt="${option}"] svg`).count()).toBe(values.length)
    expect(await page.content()).not.toContain('NaN')
  }
})

test('user input is escaped, never rendered as markup', async () => {
  const page = await newPage()
  await page.goto(PG)
  await page.fill('#pg-seed', '<b>x</b>')
  expect(await page.locator('#pg-preview b').count()).toBe(0)
  expect(await page.locator('#pg-preview svg').count()).toBeGreaterThan(0)
  await page.fill('#pg-seed', '')
  expect(await page.locator('#pg-preview svg').count()).toBeGreaterThan(0)
})

test('copy puts the snippet on the clipboard', async () => {
  const ctx = await newContext({ permissions: ['clipboard-read', 'clipboard-write'] })
  const page = await ctx.newPage()
  await page.goto(PG)
  await page.fill('#pg-seed', 'copy-me')
  await page.click('#pg-panel-code')
  await page.click('#pg-copy')
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain('copy-me')
  await ctx.close()
})

test('every snippet carries the exact seed, even with quotes, backslashes and braces', async () => {
  const page = await newPage()
  await page.goto(PG)
  const seed = 'a"b\\c{x}{{y}}<i>'
  await page.fill('#pg-seed', seed)
  await page.click('#pg-panel-code')
  for (const tab of ['core', 'element', 'react', 'vue', 'svelte', 'angular']) {
    await page.click(`[data-tab="${tab}"]`)
    const code = (await page.locator('#pg-code').textContent())!
    // Read the seed back the way each framework would.
    const back = await page.evaluate(
      ([tab, code]) => {
        const decode = (s: string) => {
          const t = document.createElement('textarea')
          t.innerHTML = s
          return t.value
        }
        const js = /("(?:[^"\\]|\\.)*")/.source
        if (tab === 'element') {
          const doc = new DOMParser().parseFromString(code.split('\n').pop()!, 'text/html')
          return doc.querySelector('opaline-avatar')?.getAttribute('seed')
        }
        if (tab === 'core') return JSON.parse(code.match(new RegExp('"seed": ' + js))![1]!)
        if (tab === 'react' || tab === 'svelte')
          return JSON.parse(code.match(new RegExp('seed=\\{' + js + '\\}'))![1]!)
        const attr = tab === 'vue' ? ':seed' : '\\[seed\\]'
        let raw = code.match(new RegExp(attr + '="([^"]*)"'))![1]!
        // Angular's template sits in a TS template literal: undo that layer first.
        if (tab === 'angular') raw = raw.replace(/\\([`\\$])/g, '$1')
        // The attribute holds a single-quoted JS literal; evaluate it as the framework would.
        return new Function('return ' + decode(raw))()
      },
      [tab, code] as const,
    )
    expect(back, tab).toBe(seed)
  }
})

test('the Angular snippet separates component code from the template', async () => {
  const page = await newPage()
  await page.goto(PG)
  await page.click('#pg-panel-code')
  await page.click('[data-tab="angular"]')
  const code = (await page.locator('#pg-code').textContent())!
  expect(code).toContain('imports: [OpalineAvatar]')
  expect(code).toMatch(/protected readonly gradient = gradient/)
  expect(code).toMatch(/template: `\s*<op-avatar/)
})

test('the theme toggle persists across reloads', async () => {
  const page = await newPage({ colorScheme: 'light' })
  await page.goto(URL_)
  await page.click('#theme-toggle')
  expect(await page.evaluate(() => document.documentElement.dataset.theme)).toBe('dark')
  await page.reload()
  expect(await page.evaluate(() => document.documentElement.dataset.theme)).toBe('dark')
})

test('style-specific controls hide for other styles', async () => {
  const page = await newPage()
  await page.goto(PG)
  await pick(page, 'style', 'morph')
  expect(await page.locator('#pg-body-field').isVisible()).toBe(false)
  await pick(page, 'style', 'clay')
  expect(await page.locator('#pg-body-field').isVisible()).toBe(true)
  expect(await page.locator('#pg-text-field').isVisible()).toBe(false)
  await pick(page, 'style', 'initials')
  expect(await page.locator('#pg-text-field').isVisible()).toBe(true)
  expect(await page.locator('#pg-finish-field').isVisible()).toBe(false)
  expect(await page.locator('#pg-expression-field').isVisible()).toBe(false)
  await pick(page, 'style', 'plush')
  expect(await page.locator('#pg-accessory-field').isVisible()).toBe(true)
  // 1.3: Plush takes gummy (its default), flat or soft.
  expect(await page.locator('#pg-finish-field').isVisible()).toBe(true)
  expect(await page.locator('#pg-expression-field').isVisible()).toBe(true)
  await pick(page, 'style', 'pip')
  expect(await page.locator('#pg-form-field').isVisible()).toBe(true)
  expect(await page.locator('#pg-accessory-field').isVisible()).toBe(false)
  expect(await page.locator('#pg-finish-field').isVisible()).toBe(true)
  expect(await page.locator('#pg-expression-field').isVisible()).toBe(false)
  await pick(page, 'style', 'critters')
  expect(await page.locator('#pg-animal-field').isVisible()).toBe(true)
  expect(await page.locator('#pg-object-field').isVisible()).toBe(false)
  await pick(page, 'style', 'cosmos')
  expect(await page.locator('#pg-object-field').isVisible()).toBe(true)
  expect(await page.locator('#pg-finish-field').isVisible()).toBe(false)
  await pick(page, 'style', 'doodle')
  expect(await page.locator('#pg-scheme-field').isVisible()).toBe(true)
  expect(await page.locator('#pg-face-field').isVisible()).toBe(true)
  expect(await page.locator('#pg-expression-field').isVisible()).toBe(false)
})

test('plush and pip options reach the link and the code', async () => {
  const page = await newPage()
  await page.goto(`${PG}?seed=ada&style=plush&accessory=beret`)
  expect(await picked(page, 'accessory')).toBe('beret')
  expect(await page.locator('#pg-code').textContent()).toContain('"accessory": "beret"')
  await page.goto(`${PG}?seed=ada&style=pip&form=heart`)
  expect(await picked(page, 'form')).toBe('heart')
  expect(await page.locator('#pg-code').textContent()).toContain('"form": "heart"')
})

/**
 * Fonts never load in tests, so text falls back to a system font, and that differs by machine.
 * DejaVu Sans is wide and ships on GitHub's Ubuntu runners: forcing it here makes a layout that
 * only fits with a narrow local font fail on every machine, not just in CI.
 */
async function expectNoHorizontalScroll(path: string) {
  for (const width of [375, 320])
    for (const font of [null, 'DejaVu Sans']) {
      const page = await newPage({ viewport: { width, height: 800 } })
      await page.goto(URL_ + path)
      if (font) await page.addStyleTag({ content: `* { font-family: '${font}' !important }` })
      const [sw, cw] = await page.evaluate(() => [
        document.documentElement.scrollWidth,
        document.documentElement.clientWidth,
      ])
      expect(sw, `${width}px, ${font ?? 'default font'}`).toBeLessThanOrEqual(cw)
      await page.context().close()
    }
}

test('no horizontal scroll at phone width', () => expectNoHorizontalScroll(''))
test('no horizontal scroll on the playground at phone width', () =>
  expectNoHorizontalScroll('playground/'))
test('no horizontal scroll on the docs at phone width', () => expectNoHorizontalScroll('docs/'))
test('no horizontal scroll on the styles at phone width', () => expectNoHorizontalScroll('styles/'))
test('no horizontal scroll on the changelog at phone width', () =>
  expectNoHorizontalScroll('changelog/'))

test('the styles page shows every style and follows the typed name', async () => {
  const page = await newPage()
  await page.goto(`${URL_}styles/`)
  expect(await page.locator('[data-style-card]').count()).toBe(19)
  await page.fill('#styles-seed', 'Grace Hopper')
  const drawn = await page.locator('[data-styles-face="gradient"] svg').evaluate((e) => e.outerHTML)
  const expected = createAvatar(gradient, {
    seed: 'Grace Hopper',
    size: 120,
    instance: 'igradient',
  }).svg
  const serialized = await page.evaluate((s) => {
    const t = document.createElement('template')
    t.innerHTML = s
    return t.innerHTML
  }, expected)
  expect(strip(drawn)).toBe(strip(serialized))
  // The filter keeps one kind and can bring all of them back.
  const tiles = page.locator('[data-style-card]:visible')
  await page.locator('#style-filter label', { hasText: 'People' }).click()
  await expect.poll(() => tiles.count()).toBe(5)
  await page.locator('#style-filter label', { hasText: 'All' }).click()
  await expect.poll(() => tiles.count()).toBe(19)
  await page.locator('#style-filter label', { hasText: 'Colour & letters' }).click()
  await expect.poll(() => tiles.count()).toBe(4)
  await page.locator('#style-filter label', { hasText: 'All' }).click()
  await page.click('[data-style-card="critters"]')
  await page.waitForURL(/\/styles\/critters\/$/)
})

test('a picked option value changes the face, the code and the playground link', async () => {
  const page = await newPage()
  await page.goto(`${URL_}styles/critters/`)
  const face = page.locator('[data-sp-face="h"]')
  const before = await face.innerHTML()
  await page.click('[data-opt="animal"][data-val="fox"]')
  expect(await face.innerHTML()).not.toBe(before)
  expect(await page.locator('[data-sp-pane="react"]').textContent()).toContain('animal="fox"')
  expect(await page.locator('[data-sp-pane="core"]').textContent()).toContain("animal: 'fox'")
  // A palette shows only on the palette coat, so picking one sets the coat too.
  await page.click('[data-opt="palette"][data-val="warm"]')
  expect(await page.getAttribute('[data-opt="coat"][data-val="palette"]', 'aria-pressed')).toBe(
    'true',
  )
  await page.click('#sp-clear')
  expect(await page.locator('[data-opt][aria-pressed="true"]').count()).toBe(0)
  await page.click('[data-opt="animal"][data-val="fox"]')
  await page.click('[data-opt="palette"][data-val="warm"]')
  await page.click('[data-name="Frances"]')
  expect(await page.inputValue('#sp-seed')).toBe('Frances')
  await page.click('.sp-actions a')
  await page.waitForURL(/\/playground\//)
  expect(await page.inputValue('#pg-seed')).toBe('Frances')
  expect(await picked(page, 'animal')).toBe('fox')
  expect(await picked(page, 'palette')).toBe('warm')
})

test('options with another name in the playground still arrive', async () => {
  const page = await newPage()
  for (const [style, opt, val, control] of [
    ['gradient', 'form', 'leaf', 'gform'],
    ['folk', 'expression', 'smug', 'face'],
    ['plush', 'material', 'flat', 'finish'],
  ] as const) {
    await page.goto(`${URL_}styles/${style}/`)
    await page.click(`[data-opt="${opt}"][data-val="${val}"]`)
    await page.click('.sp-actions a')
    await page.waitForURL(/\/playground\//)
    expect(await picked(page, control), style).toBe(val)
  }
})

test('each style page draws every value of its options', async () => {
  const page = await newPage()
  await page.goto(`${URL_}styles/critters/`)
  expect(await page.locator('.sp-row').first().locator('figure').count()).toBe(19)
  expect(await page.locator('.sp-seeds figure').count()).toBe(12)
  expect(await page.locator('.sp-preset').count()).toBeGreaterThan(5)
  expect(await page.getAttribute('.sp-actions a', 'href')).toContain('style=critters')
})

test('the changelog lists every release, newest first, with its notes', async () => {
  const page = await newPage()
  await page.goto(`${URL_}changelog/`)
  const versions = await page.locator('.release-version').allTextContents()
  expect(versions[0]).toBe('1.5.0')
  expect(versions).toContain('0.1.0')
  expect(await page.locator('#v1-5-0 .release-group li').count()).toBeGreaterThan(3)
  expect(await page.locator('#v1-5-0 .release-faces opaline-avatar').count()).toBe(4)
  // The full notes sit behind a disclosure and keep the original text.
  await page.click('#v1-5-0 .release-full summary')
  expect(await page.locator('#v1-5-0 .release-body').textContent()).toContain('automata')
  // No raw markdown left in the text.
  expect(await page.locator('.releases').textContent()).not.toMatch(/\*\*|`/)
})

test('the phone menu opens, lists every page and closes on Escape', async () => {
  const page = await newPage({ viewport: { width: 390, height: 800 } })
  await page.goto(URL_)
  expect(await page.locator('.nav').isVisible()).toBe(false)
  await page.click('.menu summary')
  expect(await page.locator('.menu-panel a').allTextContents()).toEqual(
    expect.arrayContaining(['Playground', 'Styles', 'Docs', 'Changelog', 'Compare']),
  )
  await page.keyboard.press('Escape')
  expect(await page.locator('.menu-panel').isVisible()).toBe(false)
})

test('built HTML only references assets under the Pages base', () => {
  // Windows lists nested files with backslashes; compare with forward slashes on every OS.
  const pages = readdirSync(`${cwd}dist`, { recursive: true, encoding: 'utf8' })
    .map((f) => f.replaceAll('\\', '/'))
    .filter((f) => f.endsWith('.html'))
  expect(pages).toContain('compare/index.html')
  const html = pages.map((f) => readFileSync(`${cwd}dist/${f}`, 'utf8')).join('')
  expect(html).not.toMatch(/(?:src|href)="\/(?!Opaline\/)[^/"]/)
})

test('a shared link opens the playground on that exact avatar', async () => {
  const page = await newPage()
  await page.goto(`${PG}?seed=grace+hopper&style=initials&shape=squircle&text=Op`)
  expect(await picked(page, 'style')).toBe('initials')
  expect(await picked(page, 'shape')).toBe('squircle')
  expect(await page.inputValue('#pg-seed')).toBe('grace hopper')
  await previewMatches(
    page,
    createAvatar(initials, { seed: 'grace hopper', shape: 'squircle', text: 'Op', size: 176 }).svg,
  )
})

test('the address bar follows the controls, and Share copies it', async () => {
  const ctx = await newContext({ permissions: ['clipboard-read', 'clipboard-write'] })
  const page = await ctx.newPage()
  await page.goto(PG)
  // Defaults leave the address clean.
  expect(new URL(page.url()).search).toBe('')
  await page.fill('#pg-seed', 'a&b c')
  await pick(page, 'style', 'clay')
  await pick(page, 'finish', 'gloss')
  const params = new URL(page.url()).searchParams
  expect(Object.fromEntries(params)).toEqual({ seed: 'a&b c', style: 'clay', finish: 'gloss' })
  await page.click('#pg-share')
  const shared = new URL(await page.evaluate(() => navigator.clipboard.readText()))
  expect(shared.pathname).toBe('/Opaline/playground/')
  expect(shared.searchParams.get('seed')).toBe('a&b c')
  // The copied link restores the same state in a fresh page.
  const again = await ctx.newPage()
  await again.goto(shared.href)
  expect(await picked(again, 'finish')).toBe('gloss')
  await previewMatches(again, createAvatar(clay, { seed: 'a&b c', finish: 'gloss', size: 176 }).svg)
  await ctx.close()
})

test('unknown link values are ignored', async () => {
  const page = await newPage()
  await page.goto(`${PG}?style=constructor&size=99999&palette=%3Cb%3E`)
  expect(await picked(page, 'style')).toBe('gradient')
  expect(await page.inputValue('#pg-size')).toBe('64')
  expect(await picked(page, 'palette')).toBe('')
})

test('PNG downloads a real PNG at the chosen size', async () => {
  const page = await newPage()
  await page.goto(PG)
  await page.fill('#pg-seed', 'png me')
  await page.selectOption('#pg-size', '128')
  // The size shows at once, not only after another control re-renders.
  expect(await page.textContent('#pg-caption')).toContain('128px')
  const [download] = await Promise.all([page.waitForEvent('download'), page.click('#pg-png')])
  expect(download.suggestedFilename()).toBe('png_me.png')
  const bytes = readFileSync((await download.path())!)
  expect([...bytes.subarray(0, 8)]).toEqual([137, 80, 78, 71, 13, 10, 26, 10])
  // Width and height sit in the IHDR chunk, right after the signature.
  expect([bytes.readUInt32BE(16), bytes.readUInt32BE(20)]).toEqual([128, 128])
})

test('the compare page lists all three libraries and links home', async () => {
  const page = await newPage()
  await page.goto(`${URL_}compare/`)
  expect(await page.locator('.compare-table thead th').allTextContents()).toEqual([
    '',
    'Opaline',
    'DiceBear',
    'Boring Avatars',
  ])
  expect(await page.locator('.compare-table tbody tr').count()).toBeGreaterThan(8)
  await page.click('.nav a[href$="/playground/"]')
  await page.waitForURL(/\/Opaline\/playground\/$/)
})

test('no horizontal scroll on the compare page at phone width', () =>
  expectNoHorizontalScroll('compare/'))

test('the docs follow the chosen framework and package manager', async () => {
  const ctx = await newContext({ permissions: ['clipboard-read', 'clipboard-write'] })
  const page = await ctx.newPage()
  await page.goto(`${URL_}docs/`)
  const visible = () => page.locator('.steps:visible')
  expect(await visible().getAttribute('data-fw')).toBe('react')
  await page.click('[data-pick="vue"]')
  expect(await visible().getAttribute('data-fw')).toBe('vue')
  expect(await page.locator('#groups .codeblock:visible pre').textContent()).toContain(
    'AvatarGroup',
  )
  await page.locator('.steps:visible [data-pm="pnpm"]').click()
  const install = page.locator('.steps:visible [data-install]')
  expect(await install.textContent()).toBe('pnpm add @inlaylab/opaline @inlaylab/opaline-vue')
  await page.locator('.steps:visible li').first().locator('.copy').click()
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
    'pnpm add @inlaylab/opaline @inlaylab/opaline-vue',
  )
  // Both choices survive a reload; a ?fw= link wins.
  await page.reload()
  expect(await visible().getAttribute('data-fw')).toBe('vue')
  expect(await install.textContent()).toContain('pnpm add')
  await page.goto(`${URL_}docs/?fw=angular`)
  expect(await visible().getAttribute('data-fw')).toBe('angular')
  await ctx.close()
})

test('every page links the favicon, and it is a real ICO', async () => {
  for (const path of ['', 'playground/', 'docs/', 'compare/']) {
    const html = readFileSync(`${cwd}dist/${path}index.html`, 'utf8')
    expect(html, path).toContain('href="/Opaline/favicon.ico"')
    expect(html, path).toContain('href="/Opaline/favicon.svg"')
  }
  const ico = readFileSync(`${cwd}dist/favicon.ico`)
  expect([...ico.subarray(0, 4)]).toEqual([0, 0, 1, 0])
  expect(ico.readUInt16LE(4)).toBe(3)
  const res = await fetch(`${URL_}favicon.ico`)
  expect(res.ok).toBe(true)
})

test('the hero hands its seed to the playground', async () => {
  const page = await newPage()
  await page.goto(URL_)
  await page.fill('#hero-seed', 'Zoë N')
  await page.click('#hero-customize')
  await page.waitForURL(/\/playground\//)
  expect(await page.inputValue('#pg-seed')).toBe('Zoë N')
})

test('the style row re-skins the hero, and the hue follows the name', async () => {
  const page = await newPage()
  await page.goto(URL_)
  expect(await page.locator('[data-hero]').count()).toBe(19)
  await page.locator('#hero-kinds label', { hasText: 'Characters' }).click()
  await page.click('[data-hero="critters"]')
  expect(await page.textContent('#hero-caption')).toContain('Critters')
  expect(await page.getAttribute('#hero-customize', 'href')).toContain('style=critters')
  await page.fill('#hero-seed', 'Grace Hopper')
  const hue = createAvatar(gradient, { seed: 'Grace Hopper' }).toJSON().hue
  expect(await page.textContent('#hero-caption')).toContain(`hue ${hue}°`)
})

test('the hero swaps a picked style into the centre, by mouse and by keyboard', async () => {
  const page = await newPage({ reducedMotion: 'reduce' })
  await page.goto(URL_)
  const slot = (id: string) => page.getAttribute(`[data-hero="${id}"]`, 'data-slot')
  // The hero opens on People, its first style in the centre.
  const people = HERO_KINDS[0]![2]
  const home = await slot('folk')
  await page.click('[data-hero="folk"]')
  expect(await slot('folk')).toBe('0')
  expect(await slot(people[0]!)).toBe(home)
  // The arrow key picks the style after Folk in the ring.
  const after = STYLE_INFO.find((s) => s.id === people[people.indexOf('folk') + 1])!
  await page.keyboard.press('ArrowRight')
  expect(await slot(after.id)).toBe('0')
  expect(await page.locator('[data-hero]:not([hidden])[data-slot="0"]').count()).toBe(1)
  expect(await page.textContent('#hero-caption')).toContain(after.name)
})

test('each hero kind tab shows exactly that kind, its first style in the centre', async () => {
  const page = await newPage({ reducedMotion: 'reduce' })
  await page.goto(URL_)
  for (const [, label, ids] of HERO_KINDS) {
    await page.locator('#hero-kinds label', { hasText: label }).click()
    const shown = await page
      .locator('#hero-crowd [data-hero]:visible')
      .evaluateAll((els) => els.map((e) => (e as HTMLElement).dataset.hero))
    expect(shown.sort(), label).toEqual([...ids].sort())
    expect(await page.getAttribute('[data-hero]:visible[data-slot="0"]', 'data-hero')).toBe(ids[0])
    expect(await page.locator('#hero-crowd [data-hero]:visible svg').count()).toBe(ids.length)
    expect(await page.textContent('#hero-caption')).toContain(
      STYLE_INFO.find((s) => s.id === ids[0])!.name,
    )
  }
})

test('the playground draws every 1.5 style with its options', async () => {
  const page = await newPage()
  for (const [style, id, group, option, value] of [
    [faces, 'faces', 'feyes', 'eyes', 'heart'],
    [faces, 'faces', 'moustache', 'moustache', 'brush'],
    [automata, 'automata', 'state', 'state', 'thinking'],
    [automata, 'automata', 'head', 'head', 'tv'],
    [beasties, 'beasties', 'top', 'top', 'horns'],
    [beasties, 'beasties', 'limbs', 'limbs', 'both'],
    [glass, 'glass', 'glform', 'form', 'disc'],
  ] as const) {
    await page.goto(`${PG}?seed=ada&style=${id}`)
    expect(await page.locator(`#pg-${group}-field`).isVisible()).toBe(true)
    if (await page.locator(`#pg-${group}-field`).evaluate((e) => e.tagName === 'DETAILS'))
      await page.click(`#pg-${group}-field summary`)
    await pick(page, group, value)
    await previewMatches(
      page,
      createAvatar(style as never, { seed: 'ada', [option]: value, size: 176 } as never).svg,
    )
    expect(page.url()).toContain(`${group}=${value}`)
    for (const f of ['finish', 'expression', 'palette'])
      expect(await page.locator(`#pg-${f}-field`).isVisible(), f).toBe(false)
  }
  // Glass takes a whole name and shows its first and last initials.
  await page.goto(`${PG}?seed=ada&style=glass`)
  expect(await page.locator('#pg-shape-default').textContent()).toBe('Squircle')
  await page.fill('#pg-text', 'Northwind Labs')
  await previewMatches(
    page,
    createAvatar(glass, { seed: 'ada', text: 'Northwind Labs', size: 176 }).svg,
  )
  expect(await page.textContent('#pg-text-note')).toBe('1 or 2 letters')
})

test('one switch re-skins every product screen, and Mixed brings them back', async () => {
  const page = await newPage()
  await page.goto(URL_)
  const looks = () =>
    page
      .locator('.demos opaline-avatar')
      .evaluateAll((els) => [...new Set(els.map((e) => e.getAttribute('look')))])
  const mixed = await looks()
  expect(mixed.length).toBeGreaterThan(3)
  await page.locator('#skin label', { hasText: 'Folk' }).click()
  expect(await looks()).toEqual(['folk'])
  await page.locator('#skin label', { hasText: 'Mixed' }).click()
  expect(await looks()).toEqual(mixed)
})

test('the live parts on the home page respond', async () => {
  const page = await newPage()
  await page.goto(URL_)
  await page.fill('#live-range', '3')
  expect(await page.textContent('#live-group [data-opaline-more]')).toBe('+7')
  await page.locator('.h-col label', { hasText: 'busy' }).click()
  expect(await page.getAttribute('#live-status', 'status')).toBe('busy')
  const [download] = await Promise.all([page.waitForEvent('download'), page.click('#live-png')])
  expect(download.suggestedFilename()).toBe('kofi.png')
  const state = () =>
    page
      .locator('.marquee-track')
      .first()
      .evaluate((e) => getComputedStyle(e).animationPlayState)
  expect(await state()).toBe('running')
  await page.click('#marquee-toggle')
  await page.mouse.move(0, 0)
  expect(await state()).toBe('paused')
})

/** Every hue a name can give must keep text readable, in both themes. */
test('text on the colour clears 4.5:1 at every hue', async () => {
  for (const colorScheme of ['light', 'dark'] as const) {
    const page = await newPage({ colorScheme, reducedMotion: 'reduce' })
    await page.goto(`${URL_}changelog/`)
    const bad = await page.evaluate(() => {
      const ctx = document.createElement('canvas').getContext('2d', { willReadFrequently: true })!
      const lum = (color: string) => {
        ctx.fillStyle = color
        ctx.fillRect(0, 0, 1, 1)
        const [r, g, b] = [...ctx.getImageData(0, 0, 1, 1).data].slice(0, 3).map((v) => {
          const c = v / 255
          return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
        })
        return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!
      }
      const ratio = (a: string, b: string) => {
        const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m)
        return (x! + 0.05) / (y! + 0.05)
      }
      const css = (sel: string, prop: 'color' | 'backgroundColor') =>
        getComputedStyle(document.querySelector(sel)!)[prop]
      const probe = document.body.appendChild(document.createElement('p'))
      const token = (name: string) => {
        probe.style.color = `var(${name})`
        return getComputedStyle(probe).color
      }
      const tile = document.querySelector<HTMLElement>('.release-faces a')!
      const out: string[] = []
      for (let hue = 0; hue < 360; hue += 5) {
        document.documentElement.style.setProperty('--hue', String(hue))
        tile.style.setProperty('--t', String(hue))
        const field = css('.field', 'backgroundColor')
        const pairs: [string, string, string][] = [
          ['heading', css('.field h1', 'color'), field],
          ['lede', css('.field p', 'color'), field],
          ['button', css('.btn.primary', 'color'), css('.btn.primary', 'backgroundColor')],
          ['tile', css('.release-faces a', 'color'), css('.release-faces a', 'backgroundColor')],
          ...['--background', '--soft', '--muted', '--accent-soft'].map(
            (bg) => [`accent on ${bg}`, token('--accent'), token(bg)] as [string, string, string],
          ),
        ]
        for (const [name, a, b] of pairs)
          if (ratio(a, b) < 4.5) out.push(`${name} at ${hue}: ${ratio(a, b).toFixed(2)}`)
      }
      return out
    })
    expect(bad, colorScheme).toEqual([])
    await page.context().close()
  }
})

test('the home proof shows the same checksum from the build and from the browser', async () => {
  const page = await newPage()
  await page.goto(URL_)
  expect(await page.locator('.plate figure').count()).toBe(24)
  const panes = page.locator('.h-proof-panes code')
  // The browser pane is measured live: wait until the hash has replaced the build-time text.
  await page.waitForFunction(
    () => document.getElementById('proof-sum')?.dataset.measured === 'true',
  )
  expect(await panes.nth(1).textContent()).toBe(await panes.nth(0).textContent())
})

test('each framework has its own guide page, and search finds it', async () => {
  const page = await newPage()
  await page.goto(`${URL_}docs/`)
  await page.fill('#docs-search', 'svelte')
  await page.locator('#docs-results a').first().click()
  await page.waitForURL(/\/docs\/svelte\/$/)
  expect(await page.textContent('.prose h1')).toContain('Svelte')
  // Repo screenshots are dropped from the site copy of the guide.
  expect(await page.locator('.prose img').count()).toBe(0)
})

test('no horizontal scroll on a style page and a guide at phone width', async () => {
  await expectNoHorizontalScroll('styles/gradient/')
  await expectNoHorizontalScroll('docs/react/')
}, 90_000)
test('no horizontal scroll on a style page with long option rows at phone width', async () => {
  await expectNoHorizontalScroll('styles/folk/')
  await expectNoHorizontalScroll('styles/inkwell/')
}, 90_000)
