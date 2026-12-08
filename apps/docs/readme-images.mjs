// Redraws the README images in docs/assets and the share card (public/og.png) from real avatars, in
// the site's own colours and fonts: `pnpm --filter docs readme-images`. Needs no network.
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright'
import { createAvatar } from '@inlaylab/opaline'
import { aura } from '@inlaylab/opaline/aura'
import { clay } from '@inlaylab/opaline/clay'
import { cosmos } from '@inlaylab/opaline/cosmos'
import { critters } from '@inlaylab/opaline/critters'
import { doodle } from '@inlaylab/opaline/doodle'
import { folk } from '@inlaylab/opaline/folk'
import { gradient } from '@inlaylab/opaline/gradient'
import { initials } from '@inlaylab/opaline/initials'
import { inkwell } from '@inlaylab/opaline/inkwell'
import { isometric } from '@inlaylab/opaline/isometric'
import { moji } from '@inlaylab/opaline/moji'
import { morph } from '@inlaylab/opaline/morph'
import { pip } from '@inlaylab/opaline/pip'
import { plush } from '@inlaylab/opaline/plush'
import { contour } from '@inlaylab/opaline/contour'
import { faces } from '@inlaylab/opaline/faces'
import { automata } from '@inlaylab/opaline/automata'
import { beasties } from '@inlaylab/opaline/beasties'
import { glass } from '@inlaylab/opaline/glass'

const path = (p) => fileURLToPath(new URL(p, import.meta.url))
const { version } = JSON.parse(readFileSync(path('../../packages/core/package.json'), 'utf8'))
const require = createRequire(import.meta.url)
const font = (family, file, weight) =>
  `@font-face{font-family:'${family}';font-weight:${weight};src:url(data:font/woff2;base64,${readFileSync(require.resolve(file)).toString('base64')})}`
const FONTS = [
  font(
    'Bricolage',
    '@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-opsz-normal.woff2',
    '200 800',
  ),
  font('Figtree', '@fontsource-variable/figtree/files/figtree-latin-wght-normal.woff2', '300 900'),
  font('Geist Mono', '@fontsource/geist-mono/files/geist-mono-latin-400-normal.woff2', 400),
].join('')

let n = 0
// Branding shows only smiling and playful faces; styles without expressions ignore this.
const FUN = ['beam', 'cheeky', 'giggle', 'wink', 'proud', 'content']
const PEOPLE = new Set([folk, doodle])
// Styles that draw their own tile: on a colour tile they stand alone, in the ring they get a circle.
const OWN_TILE = new Set([folk, doodle, moji, inkwell, isometric, automata, beasties])
// Styles that are always a tile: on a colour tile and in the ring they turn round.
const ROUND = new Set([contour, faces, glass])
const face = (style, seed, opts = {}) =>
  createAvatar(style, {
    seed,
    size: 200,
    instance: `r${n}`,
    ...(PEOPLE.has(style) ? {} : { expression: FUN[n++ % FUN.length] }),
    ...opts,
  }).svg

// The site's tokens: a field or tile is flat colour in one hue. Corners stay transparent, so the
// images sit on GitHub's light and dark pages alike.
const CSS = `${FONTS}
*{box-sizing:border-box;margin:0}
body{background:transparent;color:#17181c;font:500 26px/1.45 Figtree;-webkit-font-smoothing:antialiased}
svg{display:block;width:100%;height:auto}
h1,h2,h3,b.d{font-family:Bricolage;letter-spacing:-.04em;line-height:.95;font-weight:750}
.page{width:1600px;display:grid;gap:20px}
.field,.tile{position:relative;overflow:hidden;border-radius:44px;background:oklch(.89 .075 var(--t));color:oklch(.27 .07 var(--t))}
.field{background:oklch(.87 .1 var(--t));color:oklch(.25 .07 var(--t))}
.soft{border-radius:44px;background:#f5f5f7}
.pill{display:inline-block;padding:8px 22px;border-radius:999px;background:oklch(.25 .07 var(--t) / .11);font-size:25px;font-weight:600;white-space:nowrap}
.c{position:absolute;left:var(--x);top:var(--y);width:var(--w);transform:translate(-50%,-50%)}
pre{font:400 27px/1.62 'Geist Mono';color:#1f2328;white-space:pre-wrap}
.k{color:#cf222e}.s{color:#0a3069}.f{color:#8250df}
`

const STYLES = [
  ['Gradient', gradient, 245, 'Smooth and expressive', 'Ada'],
  ['Critters', critters, 75, 'Vinyl-toy animals', 'Kofi'],
  ['Moji', moji, 340, 'Bright cartoon people', 'Aiko'],
  ['Cosmos', cosmos, 262, 'Glowing space objects', 'Hana'],
  ['Plush', plush, 350, 'Gummy critters', 'Mateo'],
  ['Inkwell', inkwell, 40, 'Inked people with props', 'Søren'],
  ['Folk', folk, 25, 'People with personality', 'Priya'],
  ['Isometric', isometric, 200, 'Little block characters', 'Zoë'],
  ['Clay', clay, 145, 'Little characters', 'Lena'],
  ['Morph', morph, 190, 'Blob with a face', 'Grace'],
  ['Contour', contour, 160, 'Contour-map tiles', 'Linus'],
  ['Doodle', doodle, 100, 'Face-only line drawing', 'Ravi'],
  ['Pip', pip, 55, 'Shapes with pill eyes', 'Ines'],
  ['Aura', aura, 220, 'Glowing orb', 'Maya'],
  ['Initials', initials, 165, 'Letters on a tile', 'Olu'],
  ['Faces', faces, 15, 'Full-bleed faces', 'Amara'],
  ['Automata', automata, 185, 'Bots for your agents', 'Tomás'],
  ['Beasties', beasties, 125, 'Little monsters', 'Yuki'],
  ['Glass', glass, 240, 'Glass monograms', 'Noor'],
]
// One person in the middle, their other styles evenly round them on an ellipse: the site's hero.
const RING = STYLES.map((_, i) => {
  if (!i) return [50, 50, 47]
  const a = ((-110 + ((i - 1) * 360) / (STYLES.length - 1)) * Math.PI) / 180
  return [50 + 41 * Math.cos(a), 50 + 40 * Math.sin(a), i % 2 ? 13 : 11.5]
})
const crowd = STYLES.map(([, style], i) => {
  const [x, y, w] = RING[i]
  return `<div class="c" style="--x:${x}%;--y:${y}%;--w:${w}%">${face(style, 'Starfire', OWN_TILE.has(style) || ROUND.has(style) ? { shape: 'circle' } : { expression: undefined })}</div>`
}).join('')

const cover = `<div class="field" style="--t:244;height:840px">
  <div style="position:absolute;left:72px;top:64px;display:flex;align-items:center;gap:20px"><b class="d" style="font-size:52px">Opaline</b><span class="pill">v${version}</span></div>
  <div style="position:absolute;left:72px;top:235px;width:760px">
    <h1 style="font-size:132px">Give every user a face.</h1>
    <p style="margin:34px 0 34px;font-size:33px;line-height:1.35">Seeded SVG avatars.<br>The same name draws the same face, everywhere.</p>
    <div style="display:flex;gap:10px;flex-wrap:wrap">${['React', 'Vue', 'Svelte', 'Angular', 'Web Components'].map((t) => `<span class="pill">${t}</span>`).join('')}</div>
  </div>
  <div style="position:absolute;right:36px;top:54px;width:748px;height:732px">${crowd}</div>
</div>`

const og = `<div class="field" style="--t:244;width:1200px;height:630px;border-radius:0">
  <b class="d" style="position:absolute;left:60px;top:50px;font-size:42px">Opaline</b>
  <div style="position:absolute;left:60px;top:186px;width:560px">
    <h1 style="font-size:100px">Give every user a face.</h1>
    <p style="margin-top:28px;font-size:27px;line-height:1.35">Seeded SVG avatars for React, Vue, Svelte, Angular and Web Components</p>
  </div>
  <div style="position:absolute;right:22px;top:36px;width:574px;height:558px">${crowd}</div>
</div>`

const tile = ([name, style, hue, hint, seed], i) =>
  `<div class="tile" style="--t:${hue};grid-column:span ${[5, 4][i] ?? 3};height:310px;padding:24px 28px">
    <h3 style="font-size:42px">${name}</h3><p style="margin-top:6px;font-size:22px">${hint}</p>
    <div style="position:absolute;right:${i < 2 ? 4 : -2}%;bottom:${i < 2 ? -64 : -44}px;width:${i < 2 ? 320 : 250}px">${face(style, seed, OWN_TILE.has(style) ? { shape: 'none' } : ROUND.has(style) ? { shape: 'circle' } : {})}</div>
  </div>`
const styles = `<div style="display:grid;grid-template-columns:repeat(12,1fr);gap:16px">${STYLES.map(tile).join('')}</div>`

// code: the exact call from the README, and the avatar it makes
const code = `<div style="display:grid;grid-template-columns:1fr 560px;gap:20px">
  <div class="soft" style="padding:64px 56px;display:grid;align-content:center">
    <pre><span class="k">import</span> { createAvatar } <span class="k">from</span> <span class="s">'@inlaylab/opaline'</span>
<span class="k">import</span> { clay } <span class="k">from</span> <span class="s">'@inlaylab/opaline/clay'</span>

<span class="k">const</span> { svg } = <span class="f">createAvatar</span>(clay, {
  seed: <span class="s">'ada@inlay.dev'</span>,
  finish: <span class="s">'gloss'</span>,
})</pre>
  </div>
  <div class="field" style="--t:25;height:560px;display:grid;place-items:center"><div style="width:430px">${createAvatar(clay, { seed: 'ada@inlay.dev', finish: 'gloss', size: 200, instance: 'code' }).svg}</div></div>
</div>`

const FEED = [
  ['Ada Lovelace', 'Pushed 3 commits to main', clay],
  ['Grace Hopper', 'Commented on #142', critters],
  ['Linus Pauling', 'Opened a pull request', folk],
  ['Margaret Hamilton', 'Approved the release', gradient],
]
const GREY = `<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="20" fill="#d5d6dc"/><circle cx="20" cy="16" r="7" fill="#f5f5f7"/><path d="M6 34a14 14 0 0 1 28 0a20 20 0 0 1-28 0" fill="#f5f5f7"/></svg>`
const feed = (pic) =>
  FEED.map(
    (f, i) =>
      `<div style="display:flex;align-items:center;gap:24px;margin-top:26px"><div style="width:92px;flex:none">${pic(f, i)}</div><div><b style="font-size:29px;font-weight:700">${f[0]}</b><br><span style="opacity:.8;font-size:25px">${f[1]}</span></div></div>`,
  ).join('')
const why = `<div style="display:grid;grid-template-columns:1fr 1fr;gap:20px">
  <div class="soft" style="padding:48px 52px 56px;color:#5c5e67"><h2 style="font-size:58px">Before</h2>${feed(() => GREY)}</div>
  <div class="field" style="--t:145;padding:48px 52px 56px"><h2 style="font-size:58px">With Opaline</h2>${feed(([name, , style]) => face(style, name, PEOPLE.has(style) ? { shape: 'circle' } : {}))}</div>
</div>`

// finishes: one hood body per finish
const finishes = `<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:16px">${[
  ['flat', 'cat', 25, 'Ada'],
  ['soft', 'bear', 145, 'Grace'],
  ['gloss', 'bunny', 220, 'Barbara'],
  ['gummy', 'fox', 75, 'Linus'],
]
  .map(
    ([finish, ears, hue, seed]) =>
      `<div class="tile" style="--t:${hue};height:500px;padding:30px 34px"><h3 style="font-size:46px">${finish}</h3><div style="position:absolute;left:50%;bottom:26px;width:340px;transform:translateX(-50%)">${face(clay, seed, { body: 'hood', ears, finish })}</div></div>`,
  )
  .join('')}</div>`

const GROUP = ['Ada', 'Zoë', 'Kofi', 'Hana']
  .map(
    (s, i) =>
      `<div style="width:104px;margin-left:${i ? -20 : 0}px">${face(clay, s, { body: 'hood' })}</div>`,
  )
  .join('')
const PARTS = [
  [
    165,
    'Initials',
    'Letters from the seed, in any script, at WCAG AA contrast.',
    `<div style="display:flex;gap:14px">${[
      ['Ada Lovelace', 'circle'],
      ['Zoë Nguyễn', 'squircle'],
      ['Grace Hopper', 'square'],
    ]
      .map(([s, shape]) => `<div style="width:122px">${face(initials, s, { shape })}</div>`)
      .join('')}</div>`,
  ],
  [
    350,
    'Groups',
    'Overlapping avatars with a +N chip, in every framework.',
    `<div style="display:flex;align-items:center">${GROUP}<span style="display:grid;place-items:center;width:84px;height:84px;margin-left:-10px;border-radius:50%;background:#fff;font-weight:700">+2</span></div>`,
  ],
  [
    75,
    'PNG export',
    'For email, social cards and anywhere SVG is not welcome.',
    `<div style="width:190px">${face(critters, 'Kofi')}</div>`,
  ],
]
const parts = `<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:16px">${PARTS.map(([hue, name, text, art]) => `<div class="tile" style="--t:${hue};height:480px;padding:38px 40px;display:flex;flex-direction:column"><div style="flex:1;display:grid;place-items:center">${art}</div><h3 style="font-size:48px">${name}</h3><p style="margin-top:12px;line-height:1.35">${text}</p></div>`).join('')}</div>`

// ssr: the checksum is measured from the core output, never typed in
const ADA = createAvatar(gradient, { seed: 'ada' }).svg
const SHA = createHash('sha256').update(ADA).digest('hex').slice(0, 16)
const ssr = `<div style="display:grid;grid-template-columns:1fr 1fr;gap:20px">${[
  ['Server', 25],
  ['Browser', 25],
]
  .map(
    ([name, hue], i) =>
      `<div class="field" style="--t:${hue};height:430px;padding:46px 52px"><h2 style="font-size:66px">${name}</h2><pre style="position:absolute;left:52px;bottom:46px;color:inherit;font-size:25px">seed   ada\nsha256 ${SHA}\n${Buffer.byteLength(ADA).toLocaleString('en')} bytes</pre><div style="position:absolute;right:34px;top:44px;width:270px">${createAvatar(gradient, { seed: 'ada', size: 200, instance: `ssr${i}` }).svg}</div></div>`,
  )
  .join('')}</div>`

// The new styles of one release, side by side.
const fresh = (names) =>
  `<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:16px">${STYLES.filter(([n]) =>
    names.includes(n),
  )
    .map(
      ([name, style, hue, hint, seed]) =>
        `<div class="tile" style="--t:${hue};height:500px;padding:30px 34px"><h3 style="font-size:46px">${name}</h3><p style="margin-top:6px;font-size:23px">${hint}</p><div style="position:absolute;left:50%;bottom:${ROUND.has(style) ? 34 : -40}px;width:${ROUND.has(style) ? 280 : 340}px;transform:translateX(-50%)">${face(style, seed, ROUND.has(style) ? { shape: 'circle' } : { shape: 'none' })}</div></div>`,
    )
    .join('')}</div>`

const b = await chromium.launch()
const page = await b.newPage({ viewport: { width: 1600, height: 1000 } })
for (const [file, body] of [
  ['../../docs/assets/cover.png', cover],
  ['../../docs/assets/styles.png', styles],
  ['../../docs/assets/code.png', code],
  ['../../docs/assets/why.png', why],
  ['../../docs/assets/finishes.png', finishes],
  ['../../docs/assets/new-in-1-1.png', parts],
  ['../../docs/assets/new-in-1-4.png', fresh(['Moji', 'Inkwell', 'Isometric', 'Contour'])],
  ['../../docs/assets/release-1-5.png', fresh(['Faces', 'Automata', 'Beasties', 'Glass'])],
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
