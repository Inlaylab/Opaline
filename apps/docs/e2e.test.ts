import type { ChildProcess } from 'node:child_process'
import { readdirSync, readFileSync } from 'node:fs'
import { createServer } from 'node:http'
import type { AddressInfo } from 'node:net'
import { fileURLToPath } from 'node:url'
import { createAvatar, type Style } from '@inlaylab/opaline'
import { STYLES } from '@inlaylab/opaline/all'
import { CATALOG, GROUPS, REDRAWN_3 } from './src/data/catalog'
import { LOOK_IDS } from './src/scripts/looks'
import { chromium, type Browser, type BrowserContextOptions, type Page } from 'playwright'
import { afterAll, beforeAll, expect, test } from 'vitest'
import { runSync, startServer, stopServer } from '../../tools/spawn-server.ts'

const cwd = fileURLToPath(new URL('.', import.meta.url))
const PORT = 4320
const URL_ = `http://localhost:${PORT}/`
const PG = `${URL_}playground/`
let server: ChildProcess
let browser: Browser
const look = (id: string) => STYLES[id as keyof typeof STYLES] as Style<any>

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

// Tests never touch the network: an outside request would make every page load wait on the internet.
async function newContext(options?: BrowserContextOptions) {
  const ctx = await browser.newContext(options)
  await ctx.route(
    (url) => url.hostname !== 'localhost',
    (route) => route.abort(),
  )
  return ctx
}
const newPage = async (options?: BrowserContextOptions) => (await newContext(options)).newPage()

/** Clicks a playground radio the way a person would: on its label. */
const pick = async (page: Page, name: string, value: string) => {
  await opened(page, `input[name="${name}"][value="${value}"]`)
  await page.locator(`label:has(> input[name="${name}"][value="${value}"])`).click()
}
/** Opens the playground dropdown that holds `selector`, if it sits in one. */
const opened = (page: Page, selector: string) =>
  page.evaluate((s) => {
    const d = document.querySelector(s)?.closest('details')
    if (d) d.open = true
  }, selector)
/** Clicks a control in one of the playground's dropdowns, opening it first. */
const press = async (page: Page, selector: string) => {
  await opened(page, selector)
  await page.click(selector)
}
const picked = (page: Page, name: string) =>
  page.locator(`input[name="${name}"]:checked`).inputValue()

const strip = (svg: string) => svg.replace(/a[0-9a-z]{7}-/g, 'ID-')
/** Compares an element's svg with the core's, after the page serializes both the same way. */
async function sameSvg(page: Page, selector: string, expected: string) {
  await expect
    .poll(async () => {
      const svg = await page
        .locator(selector)
        .first()
        .evaluate((e) => e.querySelector('svg')?.outerHTML ?? '')
      const serialized = await page.evaluate((s) => {
        const t = document.createElement('template')
        t.innerHTML = s
        return t.innerHTML
      }, expected)
      return strip(svg) === strip(serialized)
    })
    .toBe(true)
}
const previewMatches = (page: Page, expected: string) =>
  sameSvg(page, '#pg-preview [data-size="256"]', expected)

test('every catalog style has a core style and a loader', () => {
  const ids = CATALOG.map((s) => s.id).sort()
  expect(ids).toEqual(Object.keys(STYLES).sort())
  expect([...LOOK_IDS].sort()).toEqual(ids)
  expect(new Set(CATALOG.map((s) => s.group))).toEqual(new Set(GROUPS.map(([g]) => g)))
})

test('the playground shows the core output for the chosen options', async () => {
  const page = await newPage()
  await page.goto(PG)
  await page.fill('#pg-seed', 'grace@inlay.dev')
  await pick(page, 'style', 'critters')
  await pick(page, 'finish', 'gloss')
  await pick(page, 'face', 'false')
  await previewMatches(
    page,
    createAvatar(look('critters'), {
      seed: 'grace@inlay.dev',
      finish: 'gloss',
      face: false,
      size: 256,
      instance: 'p256',
    }).svg,
  )
  expect(await page.locator('#pg-code').textContent()).toContain('face={false}')
})

test('the playground builds its chips from each style’s options', async () => {
  const page = await newPage()
  await page.goto(PG)
  for (const id of ['folk', 'pixel', 'tiles', 'initials']) {
    await pick(page, 'style', id)
    const opts = Object.entries(look(id).options ?? {})
    await expect.poll(() => page.locator('#pg-fields fieldset').count()).toBe(opts.length)
    for (const [name, values] of opts)
      expect(await page.locator(`#pg-fields input[name="${name}"]`).count(), `${id} ${name}`).toBe(
        values.length + 1,
      )
  }
})

test('the newest pick wins over one that would leave it without effect', async () => {
  const page = await newPage()
  await page.goto(`${PG}?style=plush&face=false`)
  const drawn = (o: object) =>
    createAvatar(look('plush'), { seed: 'Ada Lovelace', size: 256, instance: 'p256', ...o }).svg
  await pick(page, 'expression', 'wink')
  await expect.poll(() => picked(page, 'face')).toBe('')
  await previewMatches(page, drawn({ expression: 'wink' }))
  await pick(page, 'face', 'false')
  await expect.poll(() => picked(page, 'expression')).toBe('')
  await previewMatches(page, drawn({ face: false }))
  // A pick that clashes with nothing stays.
  await pick(page, 'palette', 'pastel')
  expect(await picked(page, 'face')).toBe('false')
})

test('the playground draws every style', async () => {
  const page = await newPage()
  await page.goto(PG)
  for (const { id } of CATALOG) {
    await pick(page, 'style', id)
    await previewMatches(
      page,
      createAvatar(look(id), { seed: 'Ada Lovelace', size: 256, instance: 'p256' }).svg,
    )
  }
}, 120_000)

test('options the next style also reads carry over; the rest drop', async () => {
  const page = await newPage()
  await page.goto(`${PG}?style=folk&palette=earth&scheme=sepia`)
  await expect.poll(() => picked(page, 'palette')).toBe('earth')
  await pick(page, 'style', 'moji')
  await expect.poll(() => picked(page, 'palette')).toBe('earth')
  await expect.poll(() => new URL(page.url()).searchParams.get('scheme')).toBeNull()
})

test('the playground draws initials with a shape and custom text', async () => {
  const page = await newPage()
  await page.goto(PG)
  await page.fill('#pg-seed', 'grace hopper')
  await pick(page, 'style', 'initials')
  await pick(page, 'shape', 'square')
  await previewMatches(
    page,
    createAvatar(look('initials'), {
      seed: 'grace hopper',
      shape: 'square',
      size: 256,
      instance: 'p256',
    }).svg,
  )
  await page.fill('#pg-text', 'Op')
  await previewMatches(
    page,
    createAvatar(look('initials'), {
      seed: 'grace hopper',
      shape: 'square',
      text: 'Op',
      size: 256,
      instance: 'p256',
    }).svg,
  )
  await press(page, '[data-tab="core"]')
  expect(await page.locator('#pg-code').textContent()).toContain('"text": "Op"')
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
  await press(page, '#pg-copy')
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain('copy-me')
  await ctx.close()
})

test('every snippet carries the exact seed, even with quotes, backslashes and braces', async () => {
  const page = await newPage()
  await page.goto(PG)
  const seed = 'a"b\\c{x}{{y}}<i>'
  await page.fill('#pg-seed', seed)
  for (const tab of ['core', 'element', 'react', 'vue', 'svelte', 'angular']) {
    await press(page, `[data-tab="${tab}"]`)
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
  await press(page, '[data-tab="angular"]')
  const code = (await page.locator('#pg-code').textContent())!
  expect(code).toContain('imports: [OpalineAvatar]')
  expect(code).toMatch(/protected readonly gradient = gradient/)
  expect(code).toMatch(/template: `\s*<op-avatar/)
})

test('a shared link opens the playground on that exact avatar', async () => {
  const page = await newPage()
  await page.goto(`${PG}?seed=grace+hopper&style=pixel&hair=crest&palette=earth&status=busy`)
  await expect.poll(() => picked(page, 'style')).toBe('pixel')
  expect(await picked(page, 'hair')).toBe('crest')
  expect(await picked(page, 'status')).toBe('busy')
  expect(await page.inputValue('#pg-seed')).toBe('grace hopper')
  await previewMatches(
    page,
    createAvatar(look('pixel'), {
      seed: 'grace hopper',
      hair: 'crest',
      palette: 'earth',
      status: 'busy',
      size: 256,
      instance: 'p256',
    }).svg,
  )
})

test('the address bar follows the controls, and Copy link copies it', async () => {
  const ctx = await newContext({ permissions: ['clipboard-read', 'clipboard-write'] })
  const page = await ctx.newPage()
  await page.goto(PG)
  await expect.poll(() => page.locator('#pg-fields fieldset').count()).toBeGreaterThan(0)
  // Defaults leave the address clean.
  expect(new URL(page.url()).search).toBe('')
  await page.fill('#pg-seed', 'a&b c')
  await pick(page, 'style', 'clay')
  await pick(page, 'body', 'twist')
  await expect
    .poll(() => Object.fromEntries(new URL(page.url()).searchParams))
    .toEqual({ seed: 'a&b c', style: 'clay', body: 'twist' })
  await press(page, '#pg-link')
  const shared = new URL(await page.evaluate(() => navigator.clipboard.readText()))
  expect(shared.pathname).toBe('/playground/')
  // The copied link restores the same state in a fresh page.
  const again = await ctx.newPage()
  await again.goto(shared.href)
  expect(await picked(again, 'body')).toBe('twist')
  await previewMatches(
    again,
    createAvatar(look('clay'), { seed: 'a&b c', body: 'twist', size: 256, instance: 'p256' }).svg,
  )
  await ctx.close()
})

test('unknown link values are ignored', async () => {
  const page = await newPage()
  await page.goto(`${PG}?style=constructor&palette=%3Cb%3E&status=nope`)
  await expect.poll(() => picked(page, 'style')).toBe('gradient')
  expect(await picked(page, 'palette')).toBe('')
  expect(await picked(page, 'status')).toBe('')
})

test('SVG, PNG and JPEG download as real files', async () => {
  const page = await newPage()
  await page.goto(PG)
  await page.fill('#pg-seed', 'png me')
  await expect.poll(() => page.locator('#pg-fields fieldset').count()).toBeGreaterThan(0)
  const get = async (kind: string) => {
    const [d] = await Promise.all([
      page.waitForEvent('download'),
      press(page, `[data-export="${kind}"]`),
    ])
    return [d.suggestedFilename(), readFileSync((await d.path())!)] as const
  }
  const [svgName, svg] = await get('svg')
  expect(svgName).toBe('png-me-gradient.svg')
  expect(svg.toString()).toBe(createAvatar(look('gradient'), { seed: 'png me', size: 512 }).svg)
  const [pngName, png] = await get('png')
  expect(pngName).toBe('png-me-gradient.png')
  expect([...png.subarray(0, 8)]).toEqual([137, 80, 78, 71, 13, 10, 26, 10])
  // Width and height sit in the IHDR chunk, right after the signature.
  expect([png.readUInt32BE(16), png.readUInt32BE(20)]).toEqual([512, 512])
  const [jpgName, jpg] = await get('jpeg')
  expect(jpgName).toBe('png-me-gradient.jpg')
  expect([...jpg.subarray(0, 3)]).toEqual([0xff, 0xd8, 0xff])
})

test('the theme toggle persists across reloads', async () => {
  const page = await newPage({ colorScheme: 'light' })
  await page.goto(URL_)
  await page.click('#theme-toggle')
  expect(await page.evaluate(() => document.documentElement.dataset.theme)).toBe('dark')
  await page.reload()
  expect(await page.evaluate(() => document.documentElement.dataset.theme)).toBe('dark')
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
for (const path of [
  'docs/quick-start/',
  'docs/reference/',
  'docs/stability/',
  'docs/how-many-avatars/',
  'docs/ai/',
  'sponsor/',
])
  test(`no horizontal scroll on ${path} at phone width`, () => expectNoHorizontalScroll(path))
test('no horizontal scroll on the examples at phone width', () =>
  expectNoHorizontalScroll('examples/'))
test('no horizontal scroll on the styles at phone width', () => expectNoHorizontalScroll('styles/'))
test('no horizontal scroll on the changelog at phone width', () =>
  expectNoHorizontalScroll('changelog/'))
test('no horizontal scroll on the compare page at phone width', () =>
  expectNoHorizontalScroll('compare/'))
test('no horizontal scroll on style pages and a guide at phone width', async () => {
  await expectNoHorizontalScroll('styles/gradient/')
  await expectNoHorizontalScroll('styles/folk/')
  await expectNoHorizontalScroll('styles/clay/')
  await expectNoHorizontalScroll('docs/react/')
}, 120_000)

test('the hand draws the typed name in every card and hands it to the playground', async () => {
  const page = await newPage()
  await page.goto(URL_)
  const cards = page.locator('#hero-hand [data-face]')
  expect(await cards.count()).toBe(9)
  const card = (id: string, seed: string, size = 240) =>
    createAvatar(look(id), { seed, size, shape: 'square', instance: `${id}${size}` } as never).svg
  const first = (await cards.first().getAttribute('data-face'))!
  await sameSvg(page, '#hero-hand [data-face]', card(first, 'Ada Lovelace'))
  expect(await page.textContent('#hero-tag')).toBe('@adalovelace')
  await page.fill('#hero-seed', 'Zoë N')
  await sameSvg(page, '#hero-hand [data-face]', card(first, 'Zoë N'))
  const inline = (await page.locator('#hero-inline [data-face]').first().getAttribute('data-face'))!
  await sameSvg(page, '#hero-inline [data-face]', card(inline, 'Zoë N', 72))
  expect(await page.textContent('#hero-tag')).toBe('@zoën')
  expect(await page.locator('#hero-hand a').first().getAttribute('href')).toMatch(
    new RegExp(`/styles/${first}/$`),
  )
  await page.click('#hero-go')
  await page.waitForURL(/\/playground\//)
  expect(await page.inputValue('#pg-seed')).toBe('Zoë N')
})

test('the hero survives empty, markup and reduced-motion input', async () => {
  const page = await newPage({ reducedMotion: 'reduce' })
  await page.goto(URL_)
  expect(await page.$eval('#hero-hand a', (e) => getComputedStyle(e).opacity)).toBe('1')
  await page.fill('#hero-seed', '')
  await expect.poll(() => page.textContent('#hero-tag')).toBe('@you')
  expect(await page.getAttribute('#hero-go', 'href')).toMatch(/\/playground\/$/)
  await page.fill('#hero-seed', '<img src=x>')
  await expect.poll(() => page.textContent('#hero-tag')).toBe('@<imgsrc=x>')
  expect(await page.locator('#hero-hand img, #hero-tag img').count()).toBe(0)
})

test('the home demos run on the slim element: groups, presence and export', async () => {
  const page = await newPage()
  await page.goto(URL_)
  await page.waitForFunction(() => !!document.querySelector('#live-status svg'))
  await page.locator('#live-range').fill('6')
  expect(await page.getAttribute('#live-group', 'max')).toBe('6')
  await page.locator('label:has(input[name="live-status"][value="busy"])').click()
  expect(await page.getAttribute('#live-status', 'status')).toBe('busy')
  const [download] = await Promise.all([
    page.waitForEvent('download'),
    page.click('[data-live-export="jpeg"]'),
  ])
  expect(download.suggestedFilename()).toBe('ada.jpg')
})

test('the examples proof shows the same checksum from the build and from the browser', async () => {
  const page = await newPage()
  await page.goto(`${URL_}examples/`)
  const panes = page.locator('.proof-panes code')
  // The browser pane is measured live: wait until the hash has replaced the build-time text.
  await page.waitForFunction(
    () => document.getElementById('proof-sum')?.dataset.measured === 'true',
  )
  expect(await panes.nth(1).textContent()).toBe(await panes.nth(0).textContent())
})

test('the gallery shows every style, filters by family and follows the typed name', async () => {
  const page = await newPage()
  await page.goto(`${URL_}styles/`)
  expect(await page.locator('.gal-card').count()).toBe(CATALOG.length)
  await pick(page, 'group', 'scenes')
  expect(new URL(page.url()).hash).toBe('#scenes')
  const scenes = CATALOG.filter((s) => s.group === 'scenes').length
  expect(await page.locator('.gal-card:visible').count()).toBe(scenes)
  await page.fill('#gal-seed', 'Grace')
  const id = (await page
    .locator('.gal-card:visible [data-face]')
    .first()
    .getAttribute('data-face'))!
  await sameSvg(
    page,
    `[data-face="${id}"]`,
    createAvatar(look(id), {
      seed: 'Grace',
      size: 160,
      instance: `g${id}`,
      shape: 'square',
    } as never).svg,
  )
  // A link to a family opens on it.
  await page.goto(`${URL_}styles/#people`)
  expect(await picked(page, 'group')).toBe('people')
  expect(await page.locator('.gal-card:visible').count()).toBe(
    CATALOG.filter((s) => s.group === 'people').length,
  )
})

test('a style page lists every option value, and a pick reaches the face, code and link', async () => {
  const page = await newPage()
  await page.goto(`${URL_}styles/folk/`)
  const opts = Object.values(look('folk').options ?? {})
  expect(await page.locator('[data-opt]').count()).toBe(opts.reduce((n, v) => n + v.length, 0))
  const hair = page.locator('[data-opt="hair"][data-val="crest"]')
  await hair.scrollIntoViewIfNeeded()
  // Values draw as their row comes into view.
  await expect.poll(() => hair.locator('svg').count()).toBe(1)
  await hair.click()
  expect(await hair.getAttribute('aria-pressed')).toBe('true')
  await sameSvg(
    page,
    '#sp-face',
    createAvatar(look('folk'), { seed: 'Ada Lovelace', hair: 'crest', size: 320, instance: 'h' })
      .svg,
  )
  expect(await page.locator('#sp-code').textContent()).toContain('hair="crest"')
  expect(await page.getAttribute('#sp-go', 'href')).toContain('hair=crest')
  await page.click('#sp-go')
  await page.waitForURL(/\/playground\//)
  expect(await picked(page, 'hair')).toBe('crest')
})

test('the changelog lists every release, newest first, with its notes', async () => {
  const page = await newPage()
  await page.goto(`${URL_}changelog/`)
  const versions = await page.locator('.release-version').allTextContents()
  expect(versions[0]).toBe('3.0.0')
  expect(versions).toContain('0.1.0')
  expect(await page.locator('#v3-0-0 .release-faces [role="img"]').count()).toBe(
    CATALOG.filter((s) => s.since === '3.0').length,
  )
  expect(await page.locator('#v2-0-0 .release-group li').count()).toBeGreaterThan(3)
  expect(await page.locator('#v2-0-0 .release-faces [role="img"]').count()).toBe(
    CATALOG.filter((s) => s.since === '2.0').length,
  )
  expect(await page.locator('#v1-5-0 .release-faces [role="img"]').count()).toBe(
    CATALOG.filter((s) => s.since === '1.5').length,
  )
  // No raw markdown left in the text.
  expect(await page.locator('.releases').textContent()).not.toMatch(/\*\*|`/)
})

test('the phone menu opens, lists every page and closes on Escape', async () => {
  const page = await newPage({ viewport: { width: 390, height: 800 } })
  await page.goto(URL_)
  expect(await page.locator('.nav').isVisible()).toBe(false)
  await page.click('.menu summary')
  expect(await page.locator('.menu-panel a').allTextContents()).toEqual(
    expect.arrayContaining(['Playground', 'Styles', 'Examples', 'Docs', 'Changelog']),
  )
  await page.keyboard.press('Escape')
  expect(await page.locator('.menu-panel').isVisible()).toBe(false)
})

test('every internal link and asset in the built HTML is a built file', () => {
  // Windows lists nested files with backslashes; compare with forward slashes on every OS.
  const files = readdirSync(`${cwd}dist`, { recursive: true, encoding: 'utf8' }).map((f) =>
    f.replaceAll('\\', '/'),
  )
  const pages = files.filter((f) => f.endsWith('.html'))
  expect(pages).toContain('compare/index.html')
  expect(pages.filter((f) => /^styles\/[^/]+\/index\.html$/.test(f))).toHaveLength(CATALOG.length)
  const html = pages.map((f) => readFileSync(`${cwd}dist/${f}`, 'utf8')).join('')
  const links = new Set([...html.matchAll(/(?:src|href)="\/([^"#?]*)/g)].map((m) => m[1]!))
  expect(links.size).toBeGreaterThan(CATALOG.length)
  const built = new Set(files)
  expect(
    [...links].filter((l) => !built.has(l === '' || l.endsWith('/') ? `${l}index.html` : l)),
  ).toEqual([])
})

test('every style page says what it is used for, its size and its license', () => {
  for (const { id } of CATALOG) {
    const html = readFileSync(`${cwd}dist/styles/${id}/index.html`, 'utf8')
    expect(html, id).toMatch(/Used for<\/dt>\s*<dd[^>]*>[^<]{10,}<.*>\d+\.\d KB gzipped.*>MIT</s)
  }
})

test('pages that draw no custom element do not load it', () => {
  for (const path of ['styles/', 'styles/folk/', 'playground/']) {
    const html = readFileSync(`${cwd}dist/${path}index.html`, 'utf8')
    expect(html, path).not.toContain('<opaline-avatar')
  }
})

test('the compare page lists all three libraries and links home', async () => {
  const page = await newPage()
  await page.goto(`${URL_}compare/`)
  expect(await page.locator('.compare-table thead th').allTextContents()).toEqual([
    'Feature',
    'Opaline',
    'DiceBear',
    'Boring Avatars',
  ])
  expect(await page.locator('.compare-table tbody tr').count()).toBeGreaterThan(8)
  await page.click('.nav a[href$="/playground/"]')
  await page.waitForURL(`${URL_}playground/`)
})

test('the docs follow the chosen framework and package manager', async () => {
  const ctx = await newContext({ permissions: ['clipboard-read', 'clipboard-write'] })
  const page = await ctx.newPage()
  await page.goto(`${URL_}docs/quick-start/`)
  const visible = () => page.locator('.steps:visible')
  expect(await visible().getAttribute('data-fw')).toBe('react')
  await page.click('[data-pick="vue"]')
  expect(await visible().getAttribute('data-fw')).toBe('vue')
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
  // The reference page follows the same choice.
  await page.goto(`${URL_}docs/reference/`)
  expect(await page.locator('#groups .codeblock:visible pre').textContent()).toContain(
    '@inlaylab/opaline-vue',
  )
  await page.goto(`${URL_}docs/quick-start/?fw=angular`)
  expect(await visible().getAttribute('data-fw')).toBe('angular')
  await ctx.close()
})

test('old docs links land on the new pages', async () => {
  const page = await newPage()
  for (const [from, to] of [
    ['docs/#quick-start', 'docs/quick-start/'],
    ['docs/?fw=angular', 'docs/quick-start/?fw=angular'],
    ['docs/#options', 'docs/reference/#options'],
    ['docs/?fw=vue#groups', 'docs/reference/?fw=vue#groups'],
    ['docs/#stability', 'docs/stability/'],
    ['docs/#styles', 'styles/'],
    ['docs/#nope', 'docs/#nope'],
  ]) {
    // A hash change alone does not reload, so start each link from a blank page.
    await page.goto('about:blank')
    await page.goto(URL_ + from)
    await page.waitForURL(URL_ + to, { timeout: 5000 })
  }
})

test('the introduction leads to a first avatar in one click', async () => {
  const page = await newPage()
  await page.goto(`${URL_}docs/`)
  await page.locator('.docs-content a[href="/docs/quick-start/"]').first().click({ timeout: 5000 })
  await page.waitForURL(`${URL_}docs/quick-start/`)
  expect(await page.locator('.steps:visible').count()).toBe(1)
})

test('every style but Initials shows a measured variety', async () => {
  const { VARIETY } = await import('./src/data/variety')
  const html = readFileSync(`${cwd}dist/docs/how-many-avatars/index.html`, 'utf8')
  const full = readFileSync(`${cwd}dist/llms-full.txt`, 'utf8')
  for (const { id } of CATALOG) {
    const page = readFileSync(`${cwd}dist/styles/${id}/index.html`, 'utf8')
    if (id === 'initials') {
      expect(VARIETY[id]).toBeUndefined()
      expect(page).toContain('Depends on the letters in the name')
      continue
    }
    const { text } = VARIETY[id]!
    expect(text).toMatch(/^(about|more than) \d/)
    for (const out of [html, page, full]) expect(out, id).toContain(text)
  }
})

test('a guide outside the sidebar groups still lists its sections', async () => {
  const page = await newPage()
  await page.goto(`${URL_}docs/migrating-to-2/`)
  expect(await page.locator('.dn-sub').count()).toBeGreaterThan(1)
})

test('the move to 3.0 has a guide in the sidebar, with its own title and drawings', async () => {
  const page = await newPage()
  await page.goto(`${URL_}docs/migrating-to-3/`)
  expect(await page.title()).toBe('Migrating to Opaline 3.0 | Opaline')
  expect(await page.locator('.dn-pages a[aria-current="page"]').textContent()).toBe(
    'Migrate to 3.0',
  )
  // One live drawing for each redrawn style.
  expect(await page.locator('.new-art svg').count()).toBe(REDRAWN_3.length)
})

test('the skill is served and names only real imports', async () => {
  const res = await fetch(`${URL_}SKILL.md`)
  expect(res.ok).toBe(true)
  const md = await res.text()
  expect(md).toMatch(/^---\nname: opaline\ndescription: .+\n---\n/)
  // These two draw the seed's letters, so a user ID as the seed would show the wrong ones.
  expect(md).toContain('`initials` and `glass`')
  expect(md).toContain('text={')
  const specs = [...md.matchAll(/from '(@inlaylab\/[^']+)'/g)].map((m) => m[1]!)
  expect(specs.length).toBeGreaterThan(5)
  for (const spec of specs) {
    const [, pkg, path] = spec.match(/^@inlaylab\/(opaline(?:-\w+)?)(\/.+)?$/)!
    const dir = pkg === 'opaline' ? 'core' : pkg!.replace('opaline-', '')
    const { exports } = JSON.parse(readFileSync(`${cwd}../../packages/${dir}/package.json`, 'utf8'))
    // The Angular package gets its exports from its build.
    if (exports) expect(Object.keys(exports), spec).toContain(path ? `.${path}` : '.')
  }
})

test('the AI page copies the skill, and still offers it when copying is refused', async () => {
  const skill = readFileSync(`${cwd}public/SKILL.md`, 'utf8')
  const ctx = await newContext({ permissions: ['clipboard-read', 'clipboard-write'] })
  const page = await ctx.newPage()
  await page.goto(`${URL_}docs/ai/`)
  const copy = page.locator('#skill .copy')
  await copy.click()
  const copied = await page.evaluate(() => navigator.clipboard.readText())
  expect(copied.replaceAll('\r\n', '\n').trim()).toBe(skill.replaceAll('\r\n', '\n').trim())
  await page.evaluate(() => {
    navigator.clipboard.writeText = () => Promise.reject(new Error('refused'))
  })
  await copy.click()
  await expect.poll(() => copy.textContent()).toBe('Copy failed')
  expect(await page.getAttribute('#skill a[download]', 'href')).toBe('/SKILL.md')
  await ctx.close()
})

test('the header and the footer lead to the sponsor page, with one way to pay', async () => {
  const page = await newPage()
  await page.goto(URL_)
  expect(await page.locator('.foot-nav a[href="/sponsor/"]').count()).toBe(1)
  await page.click('.nav a[href="/sponsor/"]', { timeout: 5000 })
  await page.waitForURL(`${URL_}sponsor/`)
  const pay = page.locator('main a[href*="buymeacoffee.com"]')
  expect(await pay.count()).toBe(1)
  expect(await pay.getAttribute('href')).toBe('https://buymeacoffee.com/bhavikbhensajaliya')
  expect(readFileSync(`${cwd}dist/sitemap.xml`, 'utf8')).toContain('/sponsor/</loc>')
})

test('a public count is a number, or nothing when the service fails', async () => {
  const { publicCount } = await import('./src/scripts/count')
  const api = createServer((req, res) => {
    if (req.url === '/ok') res.end('{"downloads":2259}')
    else if (req.url === '/text') res.end('{"downloads":"many"}')
    else if (req.url === '/html') res.end('<p>down</p>')
    else res.writeHead(403).end('{"downloads":1}')
  })
  await new Promise<void>((r) => api.listen(0, r))
  const at = `http://localhost:${(api.address() as AddressInfo).port}`
  expect(await publicCount(`${at}/ok`, 'downloads')).toBe(2259)
  for (const path of ['text', 'html', 'limited'])
    expect(await publicCount(`${at}/${path}`, 'downloads'), path).toBeUndefined()
  await new Promise((r) => api.close(r))
  expect(await publicCount(`${at}/ok`, 'downloads'), 'unreachable').toBeUndefined()
})

test('the header and the sponsor page show the same stars, read when the site was built', () => {
  const html = (path: string) => readFileSync(`${cwd}dist/${path}index.html`, 'utf8')
  const header = html('').match(/aria-label="GitHub repository(?:, ([\d,]+) stars)?"/)!
  const sponsor = html('sponsor/').match(/([\d,]+) stars on GitHub/)
  expect(sponsor?.[1]).toBe(header[1])
})

test('nothing on the home page draws over the open phone menu', async () => {
  const page = await newPage({ viewport: { width: 482, height: 842 }, reducedMotion: 'reduce' })
  await page.goto(URL_)
  await page.click('.menu summary')
  const covered = await page.evaluate(() => {
    const panel = document.querySelector('.menu-panel')!
    const box = panel.getBoundingClientRect()
    const hits = new Set<string>()
    for (let x = box.left + 20; x < box.right - 20; x += 10)
      for (let y = box.top + 20; y < box.bottom - 20; y += 10) {
        const top = document.elementFromPoint(x, y)
        if (top && !panel.contains(top)) hits.add(top.className.toString() || top.tagName)
      }
    return [...hits]
  })
  expect(covered).toEqual([])
})

test('every page links the favicon, and it is a real ICO', async () => {
  for (const path of ['', 'playground/', 'docs/', 'compare/']) {
    const html = readFileSync(`${cwd}dist/${path}index.html`, 'utf8')
    expect(html, path).toContain('href="/favicon.ico"')
    expect(html, path).toContain('href="/favicon.svg"')
  }
  const ico = readFileSync(`${cwd}dist/favicon.ico`)
  expect([...ico.subarray(0, 4)]).toEqual([0, 0, 1, 0])
  expect(ico.readUInt16LE(4)).toBe(3)
  const res = await fetch(`${URL_}favicon.ico`)
  expect(res.ok).toBe(true)
})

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
      // The page may hold no primary button of its own; measure one made for the test.
      document.body.appendChild(
        Object.assign(document.createElement('a'), { className: 'btn primary', textContent: 'x' }),
      )
      const token = (name: string) => {
        probe.style.color = `var(${name})`
        return getComputedStyle(probe).color
      }
      const tile = document.querySelector<HTMLElement>('.release-faces a')!
      const out: string[] = []
      for (let hue = 0; hue < 360; hue += 5) {
        document.documentElement.style.setProperty('--hue', String(hue))
        tile.style.setProperty('--t', String(hue))
        const paper = token('--background')
        const pairs: [string, string, string][] = [
          ['heading', css('.page-head h1', 'color'), paper],
          ['lede', css('.page-head p', 'color'), paper],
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
