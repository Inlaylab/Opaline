// Redraws the pictures from real avatars, in the home page's own shapes, colours and fonts:
// `pnpm --filter docs readme-images` draws docs/assets and the share card (public/og.png), and
// `pnpm --filter docs launch-images` draws the launch posts' set in docs/launch/images. Needs no network.
// Both sets are the same wide slides, 1600 x 900. Each slide leads with styles of its own, so the set shows the range. Images of older releases stay as they were drawn then.
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright'
import { createAvatar } from '@inlaylab/opaline'
import { STYLES } from '@inlaylab/opaline/all'
import { CATALOG, GROUPS, INFO } from './src/data/catalog.ts'
import { COVER, HAND } from './src/scripts/styles.ts'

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

let n = 0
const draw = (id, seed, opts = {}) =>
  createAvatar(STYLES[id], { seed, size: 200, instance: `r${n++}`, ...opts }).svg
// The site's frame: a square tile cut by a rounded card, tilted a little.
const card = (id, seed, tilt = 0, opts = {}) =>
  `<div class="sq" style="rotate:${tilt}deg">${draw(id, seed, { shape: 'square', ...opts })}</div>`
const TILT = [-4, 3, -2, 4, -3, 2, -1, 3]

// The light tokens and shapes of src/styles/site.css and home.css.
const CSS = `${FONTS}
*{box-sizing:border-box;margin:0}
:root{--paper:#f5f3ef;--card:#fdfcfa;--ink:#17161b;--mut:#5a5750;--pop:#ff7a50;--lav:#e7e8ff;--peach:#fde4d7;--mint:#d4f1eb;--butter:#f1ead2}
body{background:transparent;color:var(--ink);font:500 26px/1.4 'Bricolage Grotesque';-webkit-font-smoothing:antialiased}
svg{display:block;width:100%;height:100%}
h1,h2,h3{font-weight:650;letter-spacing:-.035em;line-height:1}
.paper{position:relative;overflow:hidden;border-radius:56px;background:var(--paper)}
.sq{width:100%;aspect-ratio:1;overflow:hidden;border-radius:24%;box-shadow:0 14px 28px rgb(22 22 26/.15)}
.pill{display:inline-block;padding:9px 24px;border-radius:999px;background:var(--ink);color:var(--paper);font-size:25px;white-space:nowrap}
.pill.light{background:var(--card);color:var(--ink)}
.pill.pop{background:var(--pop);color:var(--ink);font-weight:600}
.hand{display:flex;justify-content:center}
.hand>div{position:relative;flex:none;width:var(--cw);margin-inline:calc(var(--cw)*-.07);transform:translateY(calc(var(--d)*var(--cw)*.364)) rotate(calc(var(--k)*15deg));transform-origin:50% 120%}
.wave{position:absolute;inset:auto 0 0;color:var(--lav)}
.pebble{border-radius:56px;background:var(--card);padding:36px 40px}
pre{font:400 26px/1.62 'Geist Mono';white-space:pre-wrap}
pre i{font-style:normal;color:#ff9470}
pre s{text-decoration:none;color:#a6aeff}
`

// The home page's fan, drawn from one name.
const hand = (cw, ids, seed) =>
  `<div class="hand" style="--cw:${cw}px;position:relative">${ids
    .map((id, i) => {
      const k = (i * 2) / (ids.length - 1) - 1
      return `<div style="--k:${k};--d:${Math.abs(k) ** 1.5};z-index:${10 - Math.round(Math.abs(k) * 5)}">${card(id, seed ?? COVER[id] ?? 'Ada')}</div>`
    })
    .join('')}</div>`
const wave = (height) =>
  `<div class="wave" style="height:${height}px"><svg style="height:90px" viewBox="0 0 1440 96" preserveAspectRatio="none"><path d="M0 96V58C180 18 340 6 520 30S860 92 1040 70 1320 8 1440 34V96Z" fill="currentColor"/></svg><div style="height:${height - 89}px;margin-top:-1px;background:currentColor"></div></div>`

const og = `<div class="paper" style="width:1200px;height:630px;border-radius:0;padding-top:58px">
  ${wave(160)}
  <h1 style="position:relative;font-size:98px;text-align:center">One name.<br>${CATALOG.length} ways to draw it.</h1>
  <div style="margin-top:76px">${hand(134, HAND, 'Ada Lovelace')}</div>
  <b style="position:absolute;inset:auto 0 26px;font-size:36px;font-weight:700;letter-spacing:-.04em;text-align:center">Opaline</b>
</div>`

const GREY = `<svg viewBox="0 0 40 40"><path fill="#d3cfc7" d="M0 0h40v40H0z"/><circle cx="20" cy="16" r="7" fill="#f5f3ef"/><path d="M6 40a14 14 0 0 1 28 0" fill="#f5f3ef"/></svg>`
// every style at once: the headline takes three of the 13 x 5 cells and the 62 styles fill the rest, the boldest first.
const LEAD = [
  'pockets',
  'dinos',
  'automata',
  'moji',
  'reef',
  'mascots',
  'cosmos',
  'softies',
  'pixel',
  'paws',
]
const byGroup = GROUPS.map(([g]) => CATALOG.filter((s) => s.group === g && !LEAD.includes(s.id)))
const mixed = byGroup
  .flatMap((list) => list.map((s, i) => [(i + 0.5) / list.length, s]))
  .sort((a, b) => a[0] - b[0])
  .map(([, s]) => s)
const wide = [...LEAD.map((id) => INFO[id]), ...mixed]
if (wide.length !== 62) throw new Error(`styles.png is laid out for 62 styles, not ${wide.length}`)
const everyStyle = `<div style="display:grid;grid-template-columns:repeat(13,1fr);align-content:space-between;gap:0 16px;height:900px;background:var(--lav);padding:38px 36px 30px;text-align:center">
  <h2 style="grid-column:span 3;align-self:center;padding-bottom:26px;font-size:82px;text-align:left;white-space:nowrap">${wide.length} styles</h2>
  ${wide.map((s, i) => `<div>${card(s.id, COVER[s.id] ?? 'Ada', TILT[i % 8])}<b style="display:block;margin-top:9px;font-size:19px;font-weight:620">${s.name}</b></div>`).join('')}
</div>`

// The launch set: 1600 x 900, edge to edge, so no feed crops it or shows black corners. One
// benefit an image, said in its headline.
const slide = (bg, body, style = '') =>
  `<div style="position:relative;overflow:hidden;height:900px;background:var(--${bg});padding:64px 72px;${style}">${body}</div>`
const title = (text, size = 104) => `<h2 style="font-size:${size}px">${text}</h2>`
const sub = (text) =>
  `<p style="margin-top:20px;color:var(--mut);font-size:36px;line-height:1.3">${text}</p>`
const round = (px, art, ring) =>
  `<div style="flex:none;width:${px}px;height:${px}px;overflow:hidden;border:6px solid var(--${ring});border-radius:50%">${art}</div>`

// The README's own call, and the avatar it makes.
const call = `<div style="display:grid;grid-template-columns:410px 1fr;align-items:center;gap:72px;height:900px;background:var(--ink);padding:0 72px;color:#f5f3ef">
  <div>${card('beaks', 'ada@inlay.dev', -5, { wear: 'bow' })}</div>
  <div style="border-radius:52px;background:#232228;padding:44px 48px 52px"><pre style="margin-bottom:44px;border-radius:32px;background:#2f2e35;padding:24px 34px;font-size:30px">npm i @inlaylab/opaline</pre><pre style="font-size:30px;white-space:pre"><i>import</i> { createAvatar } <i>from</i> <s>'@inlaylab/opaline'</s>
<i>import</i> { beaks } <i>from</i> <s>'@inlaylab/opaline/beaks'</s>

<i>const</i> { svg } = createAvatar(beaks, {
  seed: <s>'ada@inlay.dev'</s>,
  wear: <s>'bow'</s>,
})</pre></div>
</div>`

const PUPPETS = [
  ['peach', 'pear', 'bear', 'uneven', 'Ada'],
  ['mint', 'twist', 'bunny', 'sleepy', 'Grace'],
  ['lav', 'cone', 'curl', 'wink', 'Barbara'],
  ['butter', 'lump', 'horns', 'three', 'Linus'],
]
const parts = slide(
  'paper',
  `${title('Set a part, or let the name pick.', 92)}
  <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:22px;margin-top:72px">${PUPPETS.map(([tone, body, ears, eyes, seed], i) => `<div class="pebble" style="background:var(--${tone});padding:48px 28px 52px;text-align:center">${card('clay', seed, TILT[i], { body, ears, eyes })}<pre style="margin-top:44px;font-size:27px;line-height:1.55;text-align:left">body  ${body}\nears  ${ears}\neyes  ${eyes}</pre></div>`).join('')}</div>`,
)

// One style for the whole team, as an app would use it.
const TEAM = [
  ['Mira Okafor', 'Shared a design'],
  ['Kofi Mensah', 'Commented on #142'],
  ['Hana Sato', 'Opened a pull request'],
  ['Leo Martins', 'Approved the release'],
]
const people = (pic) =>
  TEAM.map(
    (f, i) =>
      `<div style="display:flex;align-items:center;gap:30px;margin-top:22px"><div style="width:112px;flex:none">${pic(f, i)}</div><div><b style="font-size:38px;font-weight:650;letter-spacing:-.02em">${f[0]}</b><br><span style="color:var(--mut);font-size:29px">${f[1]}</span></div></div>`,
  ).join('')
const noGrey = slide(
  'lav',
  `${title('No more grey circles.')}
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:28px;margin-top:48px">
    <div class="pebble" style="background:#dedce4;padding:34px 48px 42px"><h3 style="font-size:40px;color:var(--mut)">Before</h3>${people(() => `<div class="sq" style="box-shadow:none">${GREY}</div>`)}</div>
    <div class="pebble" style="padding:34px 48px 42px"><h3 style="font-size:40px">With Opaline</h3>${people(([name], i) => card('paws', name, TILT[i]))}</div>
  </div>`,
)

const oneName = `<div class="paper" style="height:900px;border-radius:0;padding-top:88px">
  ${wave(230)}
  <h1 style="position:relative;font-size:134px;text-align:center">One name.<br>${CATALOG.length} ways to draw it.</h1>
  <div style="margin-top:112px">${hand(178, HAND, 'Ada Lovelace')}</div>
  <b style="position:absolute;inset:auto 0 40px;font-size:44px;font-weight:700;letter-spacing:-.04em;text-align:center">Opaline</b>
</div>`

// Every preset once, each on a style that takes it.
const LOOKS = [
  ['reef', 'Kofi Mensah', ['vivid', 'pastel', 'warm', 'cool']],
  ['skies', 'Hana Sato', ['electric', 'earth', 'mono', 'muted']],
  ['rides', 'Hana Sato', ['bold', 'inverted', 'duo']],
  ['offset', 'Ada Lovelace', ['gray']],
]
const yours = slide(
  'butter',
  `<div style="display:grid;grid-template-columns:1fr 860px;gap:56px;height:772px">
    <div style="display:flex;flex-direction:column;justify-content:space-between">
      <div>${title('Your colors.<br>Your shape.', 98)}${sub('Twelve palettes, three shapes, or your own CSS variables. Dark mode works too.')}</div>
      <div style="display:flex;gap:22px">${['circle', 'squircle', 'square'].map((shape) => `<div style="width:170px;text-align:center"><div style="height:170px">${draw('reef', 'Kofi Mensah', { shape })}</div><b style="display:block;margin-top:14px;font-size:27px;font-weight:600">${shape}</b></div>`).join('')}</div>
    </div>
    <div class="pebble" style="display:grid;grid-template-columns:repeat(4,1fr);align-content:space-between;gap:20px 26px;border-radius:56px 130px 56px 56px;padding:40px 44px 30px;text-align:center">${LOOKS.flatMap(([id, seed, names], row) => names.map((palette, i) => `<div>${card(id, seed, TILT[i + row], { palette })}<b style="display:block;margin-top:14px;font-size:26px;font-weight:600">${palette}</b></div>`)).join('')}</div>
  </div>`,
)

const oneLine = `<div style="display:flex;flex-direction:column;justify-content:space-between;height:900px;background:var(--ink);padding:64px 72px;color:#f5f3ef">
  <div style="display:flex;justify-content:space-between;align-items:center">${title('One line<br>of code.', 156)}<div style="width:380px;margin:20px 60px 0 0">${card('pockets', 'ada@inlay.dev', 5)}</div></div>
  <pre style="border-radius:40px;background:#2a2930;padding:38px 0;font-size:50px;line-height:1.3;text-align:center;white-space:pre">&lt;<i>Avatar</i> seed={<s>user.email</s>} look={<s>pockets</s>} /&gt;</pre>
  <div style="display:flex;justify-content:space-between">${['React', 'Vue', 'Svelte', 'Angular', 'Web Components', 'Plain JavaScript'].map((t) => `<span class="pill light" style="font-size:32px;padding:12px 32px">${t}</span>`).join('')}</div>
</div>`

const tile = (tone, name, text, art) =>
  `<div style="display:flex;flex-direction:column;border-radius:44px;background:var(--${tone});padding:30px 34px"><div style="display:flex;flex:1;align-items:center">${art}</div><h3 style="font-size:38px">${name}</h3><p style="margin-top:8px;min-height:65px;color:var(--mut);font-size:26px;line-height:1.25">${text}</p></div>`
const BROKEN = `<svg viewBox="0 0 40 40"><path fill="#fdfcfa" d="M0 0h40v40H0z"/><path d="M11 12h18v16H11z" fill="none" stroke="#a5a19a" stroke-width="1.6"/><path d="m11 25 5-5 4 4 3-3 6 6M12 31l16-22" fill="none" stroke="#a5a19a" stroke-width="1.6"/></svg>`
const builtIn = slide(
  'card',
  `${title('The rest is built in.', 88)}
  <div style="display:grid;grid-template-columns:repeat(3,1fr);grid-auto-rows:330px;gap:22px;margin-top:36px">
    ${tile('lav', 'Photos first', 'No photo, or a broken link? The face steps in.', `<div style="width:112px">${`<div class="sq" style="box-shadow:none">${BROKEN}</div>`}</div><span style="margin:0 22px;font-size:46px;color:var(--mut)">→</span><div style="width:112px">${card('studio', 'Hana Sato', 4)}</div>`)}
    ${tile('mint', 'Groups', 'Overlapping faces and a +N chip.', `<div style="display:flex">${['Mira', 'Kofi', 'Hana'].map((name, i) => `<div style="margin-left:${i ? -24 : 0}px">${round(118, draw('crew', name, { shape: 'square' }), 'mint')}</div>`).join('')}<div style="display:grid;place-items:center;width:118px;height:118px;margin-left:-24px;border:6px solid var(--mint);border-radius:50%;background:var(--card);font-size:34px;font-weight:650">+4</div></div>`)}
    ${tile('peach', 'Status badges', 'Online, away, busy and offline, on any style.', `<div style="display:flex;gap:18px">${['online', 'away', 'busy'].map((status, i) => `<div style="width:112px;height:112px">${draw(['snacks', 'critters', 'mugs'][i], 'Leo Martins', { status, shape: 'circle' })}</div>`).join('')}</div>`)}
    ${tile('butter', 'Readable initials', 'WCAG AA contrast on every palette, in any script.', `<div style="display:flex">${['Ada Lovelace', 'प्रिया शर्मा', 'Zoë Nguyễn'].map((name, i) => `<div style="width:118px;margin-left:${i ? -4 : 0}px">${card('initials', name, [-6, 2, 7][i])}</div>`).join('')}</div>`)}
    ${tile('lav', 'Bots with a state', 'Working, done, alert: the screen changes color.', `<div style="display:flex;gap:18px">${['working', 'done', 'alert'].map((state) => `<div style="width:112px">${draw('automata', 'ada', { state, shape: 'squircle' })}</div>`).join('')}</div>`)}
    ${tile('mint', 'PNG and JPEG', 'For email, push notifications and social cards.', `<div style="width:112px">${card('postage', 'Ada Lovelace', -5)}</div><div style="display:grid;gap:10px;margin-left:30px"><span class="pill">avatar.png</span><span class="pill light">avatar.jpg</span></div>`)}
  </div>`,
  'padding:48px 60px',
)

const FACE = createAvatar(STYLES.wings, { seed: 'Leo Martins' }).svg
const FACE_SHA = createHash('sha256').update(FACE).digest('hex').slice(0, 16)
const sameFace = slide(
  'paper',
  `${title('Same avatar on the server<br>and in the browser.', 96)}
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:28px;margin-top:52px">${['Server', 'Browser'].map((name, i) => `<div style="display:grid;grid-template-columns:1fr 300px;align-items:center;height:440px;border-radius:${i ? '56px 56px 130px 56px' : '56px'};background:var(--${i ? 'mint' : 'lav'});padding:0 48px"><div><h3 style="font-size:60px">${name}</h3><pre style="margin-top:40px;font-size:25px">${FACE_SHA}\n${Buffer.byteLength(FACE).toLocaleString('en')} bytes</pre></div><div style="height:300px">${draw('wings', 'Leo Martins')}</div></div>`).join('')}</div>
  <p style="margin-top:30px;font-size:32px;color:var(--mut)">Tested in Next, Nuxt, SvelteKit and Angular.</p>`,
)

const REDRAWN = ['paws', 'automata', 'mascots', 'beaks', 'vapor', 'studio', 'halftone', 'rovers']
const named = (id, i, px) =>
  `<div>${card(id, COVER[id] ?? 'Ada', TILT[i % 8])}<b style="display:block;margin-top:14px;font-size:${px}px;font-weight:650;letter-spacing:-.02em">${INFO[id].name}</b></div>`
const fresh3 = CATALOG.filter((s) => s.since === '3.0').map((s) => s.id)
if (fresh3.length !== 5) throw new Error(`release-3-0.png says five new, not ${fresh3.length}`)
const newIn3 = slide(
  'lav',
  `<div style="display:flex;justify-content:space-between;align-items:center">${title('Five new styles.', 104)}<span class="pill pop" style="font-size:38px;padding:14px 36px">Opaline 3.0</span></div>
  <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:0 56px;margin-top:48px;text-align:center">${fresh3.map((id, i) => named(id, i, 34)).join('')}</div>
  <h3 style="margin-top:50px;font-size:50px">And 25 redrawn.</h3>
  <div style="display:grid;grid-template-columns:repeat(8,1fr);gap:0 30px;margin-top:28px;text-align:center">${REDRAWN.map((id, i) => named(id, i + 1, 25)).join('')}</div>`,
  'padding:52px 72px 30px',
)
const release = `<div class="paper" style="height:900px;border-radius:0;padding:64px 72px">
  ${wave(330)}
  <div style="position:relative;display:flex;justify-content:space-between;align-items:center"><b style="font-size:50px;font-weight:700;letter-spacing:-.04em">Opaline</b><span class="pill pop" style="font-size:32px;padding:11px 30px">v${version}</span></div>
  <h1 style="position:relative;margin-top:44px;font-size:112px;text-align:center">${CATALOG.length} styles.<br>Five new, 25 redrawn.</h1>
  <div style="margin-top:64px">${hand(232, ['orbits', 'skies', 'softies', 'pockets', 'minis', 'paws', 'automata'])}</div>
  <div style="position:absolute;inset:auto 0 44px;display:flex;justify-content:center"><span class="pill" style="font:400 30px 'Geist Mono';padding:16px 36px">npm i @inlaylab/opaline</span></div>
</div>`

const README = [
  ['cover', oneName],
  ['why', noGrey],
  ['styles', everyStyle],
  ['code', call],
  ['clay', parts],
  ['brand', yours],
  ['new-in-1-1', builtIn],
  ['ssr', sameFace],
  ['release-3-0', newIn3],
].map(([name, body]) => [`../../docs/assets/${name}.png`, body, 1600, 56])
README.push(['public/og.png', og, 1200, 0])
const LAUNCH = [
  ['cover', oneName],
  ['why', noGrey],
  ['styles', everyStyle],
  ['brand', yours],
  ['code', oneLine],
  ['built-in', builtIn],
  ['ssr', sameFace],
  ['release-3-0', newIn3],
  [`release-v${version}`, release],
].map(([name, body]) => [`../../docs/launch/images/${name}.png`, body, 1600, 0])
const b = await chromium.launch()
const page = await b.newPage({ viewport: { width: 1600, height: 1000 } })
for (const [file, body, width, radius] of process.argv[2] === 'launch' ? LAUNCH : README) {
  // Rounded corners stay transparent, so the docs' images sit on GitHub's light and dark pages alike.
  await page.setContent(
    `<style>${CSS}</style><div class="page" style="overflow:hidden;width:${width}px;border-radius:${radius}px">${body}</div>`,
  )
  await page.evaluate(() => document.fonts.ready)
  await page.locator('.page').screenshot({ path: path(file), omitBackground: true })
}
await b.close()
