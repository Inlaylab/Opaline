// Redraws the README images in docs/assets and the share card (public/og.png) from real avatars, in
// the home page's own shapes, colours and fonts: `pnpm --filter docs readme-images`. Needs no network.
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright'
import { createAvatar } from '@inlaylab/opaline'
import { STYLES } from '@inlaylab/opaline/all'
import { CATALOG, GROUPS, INFO } from './src/data/catalog.ts'
import { COVER } from './src/scripts/styles.ts'

const path = (p) => fileURLToPath(new URL(p, import.meta.url))
const { version } = JSON.parse(readFileSync(path('../../packages/core/package.json'), 'utf8'))
const require = createRequire(import.meta.url)
const font = (family, file, weight) =>
  `@font-face{font-family:'${family}';font-weight:${weight};src:url(data:font/woff2;base64,${readFileSync(require.resolve(file)).toString('base64')})}`
const FONTS = [
  font(
    'Bricolage Grotesque',
    '@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-opsz-normal.woff2',
    '200 800',
  ),
  font('Geist Mono', '@fontsource/geist-mono/files/geist-mono-latin-400-normal.woff2', 400),
].join('')

const SEED = 'Mira Okafor'
let n = 0
const draw = (id, seed, opts = {}) =>
  createAvatar(STYLES[id], { seed, size: 200, instance: `r${n++}`, ...opts }).svg
// The site's frame: a square tile cut by a rounded card, tilted a little.
const card = (id, seed, tilt = 0, opts = {}) =>
  `<div class="sq" style="rotate:${tilt}deg">${draw(id, seed, { shape: 'square', ...opts })}</div>`
const TILT = [-4, 3, -2, 4, -3, 2, -1, 3]

// The light tokens and shapes of src/styles/site.css and home.css. Corners stay transparent, so the
// images sit on GitHub's light and dark pages alike.
const CSS = `${FONTS}
*{box-sizing:border-box;margin:0}
:root{--paper:#f5f3ef;--card:#fdfcfa;--ink:#17161b;--mut:#5a5750;--pop:#ff7a50;--lav:#e7e8ff;--peach:#fde4d7;--mint:#d4f1eb;--butter:#f1ead2}
body{background:transparent;color:var(--ink);font:500 26px/1.4 'Bricolage Grotesque';-webkit-font-smoothing:antialiased}
svg{display:block;width:100%;height:100%}
h1,h2,h3{font-weight:650;letter-spacing:-.035em;line-height:1}
.page{width:1600px}
.paper{position:relative;overflow:hidden;border-radius:56px;background:var(--paper)}
.sq{width:100%;aspect-ratio:1;overflow:hidden;border-radius:24%;box-shadow:0 14px 28px rgb(22 22 26/.15)}
.pill{display:inline-block;padding:9px 24px;border-radius:999px;background:var(--ink);color:var(--paper);font-size:25px;white-space:nowrap}
.pill.light{background:var(--card);color:var(--ink)}
.pill.pop{background:var(--pop);color:var(--ink);font-weight:600}
.inline{display:inline-flex;margin:0 .06em 0 .14em;vertical-align:-.1em}
.inline span{width:.86em;height:.86em;margin-left:-.26em;overflow:hidden;border:.05em solid var(--edge,var(--paper));border-radius:50%}
.inline span:first-child{margin-left:0}
.hand{display:flex;justify-content:center}
.hand>div{position:relative;flex:none;width:var(--cw);margin-inline:calc(var(--cw)*-.07);transform:translateY(calc(var(--d)*var(--cw)*.07)) rotate(calc(var(--k)*5deg));transform-origin:50% 120%}
.tag{position:absolute;top:-24px;left:50%;translate:-50% 0}
.og .tag{top:-20px;padding:6px 18px;font-size:21px}
.wave{position:absolute;inset:auto 0 0;color:var(--lav)}
.pebble{border-radius:56px;background:var(--card);padding:36px 40px}
pre{font:400 26px/1.62 'Geist Mono';white-space:pre-wrap}
`

const inline = (ids) =>
  `<span class="inline">${ids.map((id) => `<span>${draw(id, SEED, { shape: 'square' })}</span>`).join('')}</span>`
// The hero's fan: seven styles of one name, the middle card highest and tagged.
const HAND = ['patio', 'patches', 'paws', 'moji', 'mugs', 'socks', 'automata']
const hand = (cw) =>
  `<div class="hand" style="--cw:${cw}px">${HAND.map((id, i) => {
    const k = i - 3
    return `<div style="--k:${k};--d:${Math.abs(k) ** 1.5};z-index:${10 - Math.abs(k)}">${card(id, SEED)}${k ? '' : `<span class="pill pop tag">@miraokafor</span>`}</div>`
  }).join('')}</div>`
const wave = (height) =>
  `<div class="wave" style="height:${height}px"><svg style="height:90px" viewBox="0 0 1440 96" preserveAspectRatio="none"><path d="M0 96V58C180 18 340 6 520 30S860 92 1040 70 1320 8 1440 34V96Z" fill="currentColor"/></svg><div style="height:${height - 89}px;margin-top:-1px;background:currentColor"></div></div>`
const headline = (size) =>
  `<h1 style="font-size:${size}px;letter-spacing:-.03em;text-align:center">One name.${inline(['guild', 'pixel', 'beaks'])}<br>${CATALOG.length} ways to draw it.</h1>`

const cover = `<div class="paper" style="height:920px;padding-top:52px">
  ${wave(210)}
  <div style="position:relative;display:flex;justify-content:space-between;align-items:center;padding:0 64px"><b style="font-size:46px;font-weight:700;letter-spacing:-.04em">Opaline</b><span class="pill light">v${version}</span></div>
  <div style="position:relative;margin-top:20px">${headline(118)}</div>
  <div style="position:relative;margin-top:66px">${hand(236)}</div>
  <div style="position:absolute;inset:auto 0 44px;display:flex;justify-content:center;gap:12px">${['React', 'Vue', 'Svelte', 'Angular', 'Web Components', 'Plain JavaScript'].map((t) => `<span class="pill">${t}</span>`).join('')}</div>
</div>`

const og = `<div class="paper og" style="width:1200px;height:630px;border-radius:0;padding-top:34px">
  ${wave(130)}
  <b style="position:relative;display:block;padding-left:44px;font-size:36px;font-weight:700;letter-spacing:-.04em">Opaline</b>
  <div style="position:relative;margin-top:6px">${headline(92)}</div>
  <div style="position:relative;margin-top:54px">${hand(174)}</div>
</div>`

// styles: the home page's rooms, every style under its name
const SWELL = ['', '56px 120px 56px 56px', '120px 56px 56px 56px', '56px 56px 120px 56px']
const styles = `<div class="paper" style="--edge:var(--lav);background:var(--lav);padding:72px 48px 24px">
  <h2 style="font-size:92px;text-align:center">${GROUPS.length} families,${inline(['postage', 'dinos', 'glass'])}<br>${CATALOG.length} styles.</h2>
  <div style="columns:2;column-gap:24px;margin-top:56px">${GROUPS.map(([g, name], i) => {
    const list = CATALOG.filter((s) => s.group === g)
    return `<div class="pebble" style="break-inside:avoid;margin-bottom:24px;${i % 4 ? `border-radius:${SWELL[i % 4]}` : ''}"><div style="display:flex;justify-content:space-between;align-items:center"><h3 style="font-size:40px">${name}</h3><span class="pill" style="padding:5px 18px;background:var(--paper);color:var(--mut);font-size:22px">${list.length}</span></div><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:26px 24px;margin-top:28px;text-align:center">${list.map((s, j) => `<div>${card(s.id, COVER[s.id] ?? 'Ada', TILT[j % 8])}<b style="display:block;margin-top:12px;font-size:23px;font-weight:600">${s.name}</b></div>`).join('')}</div></div>`
  }).join('')}</div>
</div>`

// code: the exact call from the README, and the avatar it makes, on the site's dark panel
const code = `<div style="display:grid;grid-template-columns:1fr 1.75fr;align-items:center;gap:64px;border-radius:72px;background:#17161b;padding:56px 56px 56px 80px">
  <div>${card('clay', 'ada@inlay.dev', -5, { finish: 'gloss' })}</div>
  <div style="border-radius:44px;background:#232228;padding:44px 48px;color:#f5f3ef"><pre style="margin:-20px -24px 32px;border-radius:30px;background:#2f2e35;padding:18px 28px">npm i @inlaylab/opaline</pre><pre><i>import</i> { createAvatar } <i>from</i> <s>'@inlaylab/opaline'</s>
<i>import</i> { clay } <i>from</i> <s>'@inlaylab/opaline/clay'</s>

<i>const</i> { svg } = createAvatar(clay, {
  seed: <s>'ada@inlay.dev'</s>,
  finish: <s>'gloss'</s>,
})</pre></div>
  <style>pre i{font-style:normal;color:#ff9470}pre s{text-decoration:none;color:#a6aeff}</style>
</div>`

const FEED = [
  ['Ada Lovelace', 'Pushed 3 commits to main', 'chibi'],
  ['Grace Hopper', 'Commented on #142', 'critters'],
  ['Linus Pauling', 'Opened a pull request', 'moji'],
  ['Margaret Hamilton', 'Approved the release', 'mugs'],
]
const GREY = `<svg viewBox="0 0 40 40"><path fill="#d3cfc7" d="M0 0h40v40H0z"/><circle cx="20" cy="16" r="7" fill="#f5f3ef"/><path d="M6 40a14 14 0 0 1 28 0" fill="#f5f3ef"/></svg>`
const feed = (pic) =>
  FEED.map(
    (f, i) =>
      `<div style="display:flex;align-items:center;gap:28px;margin-top:28px"><div style="width:100px;flex:none">${pic(f, i)}</div><div><b style="font-size:30px;font-weight:650">${f[0]}</b><br><span style="color:var(--mut);font-size:25px">${f[1]}</span></div></div>`,
  ).join('')
const why = `<div style="display:grid;grid-template-columns:1fr 1fr;gap:20px">
  <div class="pebble" style="background:#eeebe6;padding:52px 56px 60px"><h2 style="font-size:60px;color:var(--mut)">Before</h2>${feed(() => `<div class="sq" style="box-shadow:none">${GREY}</div>`)}</div>
  <div class="pebble" style="border-radius:56px 130px 56px 56px;background:var(--lav);padding:52px 56px 60px"><h2 style="font-size:60px">With Opaline</h2>${feed(([name, , id], i) => card(id, name, TILT[i]))}</div>
</div>`

const TONES = ['peach', 'mint', 'lav', 'butter']
// finishes: one hood body per finish
const finishes = `<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:16px">${[
  ['flat', 'cat', 'Ada', 'beam'],
  ['soft', 'bear', 'Grace', 'cheeky'],
  ['gloss', 'bunny', 'Barbara', 'giggle'],
  ['gummy', 'fox', 'Linus', 'wink'],
]
  .map(
    ([finish, ears, seed, expression], i) =>
      `<div class="pebble" style="background:var(--${TONES[i]});padding:34px 24px 30px;text-align:center"><span class="pill">${finish}</span><div style="width:330px;height:330px;margin:20px auto 0">${draw('clay', seed, { body: 'hood', ears, finish, expression })}</div></div>`,
  )
  .join('')}</div>`

// parts: the home page's three overlapping circles
const chip = `<span style="display:grid;place-items:center;width:104px;height:104px;margin-left:-20px;border:5px solid var(--mint);border-radius:50%;background:var(--card);font-weight:650">+4</span>`
const PARTS = [
  [
    'Initials',
    'Letters from the seed, in any script, at WCAG AA contrast.',
    `<div style="display:flex">${['Ada Lovelace', 'Zoë Nguyễn', 'Grace Hopper'].map((s, i) => `<div style="width:124px;margin-left:${i ? -8 : 0}px">${card('initials', s, [-7, 2, 8][i])}</div>`).join('')}</div>`,
  ],
  [
    'Groups',
    'Overlapping faces with a +N chip for everyone past max.',
    `<div style="display:flex">${['Ada', 'Zoë', 'Kofi', 'Hana'].map((s, i) => `<div style="width:104px;height:104px;margin-left:${i ? -20 : 0}px;overflow:hidden;border:5px solid var(--mint);border-radius:50%">${draw('crew', s, { shape: 'square' })}</div>`).join('')}${chip}</div>`,
  ],
  [
    'PNG and JPEG',
    'For email, social cards and anywhere SVG is not welcome.',
    `<div style="width:150px">${card('paws', 'Ada', -5)}</div>`,
  ],
]
const parts = `<div style="display:flex;justify-content:center;padding:4px 0 56px">${PARTS.map(([name, text, art], i) => `<div style="position:relative;z-index:${i === 0 ? 1 : 0};display:flex;flex:none;flex-direction:column;align-items:center;justify-content:center;width:560px;height:560px;margin-left:${i ? -40 : 0}px;border-radius:50%;background:var(--${['peach', 'mint', 'butter'][i]});text-align:center;translate:0 ${[36, 0, 52][i]}px"><div style="display:grid;place-items:center;height:160px">${art}</div><h3 style="margin-top:24px;font-size:44px">${name}</h3><p style="width:370px;margin-top:12px;color:var(--mut)">${text}</p></div>`).join('')}</div>`

// ssr: the checksum is measured from the core output, never typed in
const ADA = createAvatar(STYLES.gradient, { seed: 'ada' }).svg
const SHA = createHash('sha256').update(ADA).digest('hex').slice(0, 16)
const ssr = `<div style="display:grid;grid-template-columns:1fr 1fr;gap:20px">${[
  'Server',
  'Browser',
]
  .map(
    (name, i) =>
      `<div class="pebble" style="display:grid;grid-template-columns:1fr 270px;align-items:center;gap:24px;border-radius:${i ? '56px 56px 130px 56px' : '56px'};background:var(--${i ? 'mint' : 'lav'});padding:52px 56px"><div><h2 style="font-size:64px">${name}</h2><pre style="margin-top:56px;font-size:23px">seed   ada\nsha256 ${SHA}\n${Buffer.byteLength(ADA).toLocaleString('en')} bytes</pre></div><div style="height:270px">${draw('gradient', 'ada')}</div></div>`,
  )
  .join('')}</div>`

// The new styles of one release, dealt side by side.
const fresh = (ids) =>
  `<div class="paper" style="display:grid;grid-template-columns:repeat(4,1fr);gap:52px 48px;background:var(--lav);padding:64px 72px 56px;text-align:center">${ids.map((id, i) => `<div>${card(id, COVER[id] ?? 'Ada', TILT[i])}<b style="display:block;margin-top:22px;font-size:34px;font-weight:650;letter-spacing:-.03em">${INFO[id].name}</b></div>`).join('')}</div>`

const b = await chromium.launch()
const page = await b.newPage({ viewport: { width: 1600, height: 1000 } })
for (const [file, body] of [
  ['../../docs/assets/cover.png', cover],
  ['../../docs/assets/styles.png', styles],
  ['../../docs/assets/code.png', code],
  ['../../docs/assets/why.png', why],
  ['../../docs/assets/finishes.png', finishes],
  ['../../docs/assets/new-in-1-1.png', parts],
  [
    '../../docs/assets/release-2-0.png',
    fresh(['pixel', 'chibi', 'origami', 'halftone', 'mascots', 'tiles', 'patches', 'massing']),
  ],
  ['../../docs/assets/ssr.png', ssr],
  ['public/og.png', og],
]) {
  await page.setContent(
    `<style>${CSS}</style><div class="page" style="${file.endsWith('og.png') ? 'width:1200px' : ''}">${body}</div>`,
  )
  await page.evaluate(() => document.fonts.ready)
  await page.locator('.page').screenshot({ path: path(file), omitBackground: true })
}
await b.close()
