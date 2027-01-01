// Renders the launch video, docs/launch/demo.mp4, from the real playground in dist:
// `pnpm --filter docs build && pnpm --filter docs demo-video`. Needs no network, but does need ffmpeg
// with libx264, on PATH or in $FFMPEG. FPS=10 gives a quick draft; OUT=<file> writes it elsewhere.
// The voice and music come from docs/launch/demo-audio.m4a, timed to the scenes below: change a scene's
// length and that track needs a new mix.
//
// Every frame is stepped and captured on its own, so motion is even however slow the machine is. Each
// scene opens the playground at its own address, so the scenes render side by side.
import { spawn, spawnSync } from 'node:child_process'
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { availableParallelism, tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright'
import { createAvatar } from '@inlaylab/opaline'
import { STYLES } from '@inlaylab/opaline/all'
import { CATALOG } from './src/data/catalog.ts'
import { HAND } from './src/scripts/styles.ts'

const path = (p) => fileURLToPath(new URL(p, import.meta.url))
const FPS = Number(process.env.FPS ?? 60)
const OUT = process.env.OUT ?? path('../../docs/launch/demo.mp4')
const AUDIO = path('../../docs/launch/demo-audio.m4a')
const FFMPEG = process.env.FFMPEG ?? 'ffmpeg'
const SITE = 'https://opaline.inlaylab.dev/'
const PG = `${SITE}playground/`
const NAME = 'Ada Lovelace'
const HERO = 'pockets'

if (spawnSync(FFMPEG, ['-version']).status !== 0)
  throw new Error('ffmpeg not found: put it on PATH or set FFMPEG')
if (!existsSync(path('dist/playground/index.html')))
  throw new Error('No dist: run `pnpm --filter docs build` first')

const font = Buffer.from(
  readFileSync(
    createRequire(import.meta.url).resolve(
      '@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-opsz-normal.woff2',
    ),
  ),
).toString('base64')

let n = 0
const draw = (id, seed, opts = {}) =>
  createAvatar(STYLES[id], { seed, size: 200, instance: `v${n++}`, ...opts }).svg

const MEMBERS = [
  ['Mira Okafor', 'Product design'],
  ['Kofi Mensah', 'Engineering'],
  ['Hana Sato', 'Research'],
  ['Leo Martins', 'Support'],
  ['Zoë Nguyễn', 'Marketing'],
  ['Jonas Berg', 'Engineering'],
  ['Priya Nair', 'Data'],
  ['Clara Weiss', 'Operations'],
]
const GREY =
  '<svg viewBox="0 0 40 40"><path fill="#d3cfc7" d="M0 0h40v40H0z"/><circle cx="20" cy="16" r="7" fill="#f5f3ef"/><path d="M6 40a14 14 0 0 1 28 0" fill="#f5f3ef"/></svg>'
// The styles the end list goes through, one after another.
const CROWD = [HERO, 'peekers', 'rovers']
const members = (faces) =>
  `<h2>Members <small>${MEMBERS.length}</small></h2><div class="grid">${MEMBERS.map(
    ([name, role], i) =>
      `<div class="row"><div class="pic">${GREY}${
        faces
          ? CROWD.map(
              (id, k) =>
                `<i data-face="${k}" data-i="${i}">${draw(id, name, { shape: 'circle' })}</i>`,
            ).join('')
          : ''
      }</div><div><b>${name}</b><span>${role}</span></div></div>`,
  ).join('')}</div>`
const outro = `<div class="hand">${HAND.map((id, i) => `<div data-card="${i}">${draw(id, NAME, { shape: 'squircle' })}</div>`).join('')}</div>
<h1>Give every user a face.</h1>
<p class="url">opaline.inlaylab.dev</p>
<p class="fine">Free and open source. React, Vue, Svelte, Angular, HTML.</p>`

// The page area is 1680×834 and shows the playground at 1440×715 before the camera moves in.
const W = 1680
const H = 834
const VW = 1440
const stage = `<!doctype html><meta charset="utf-8"><style>
@font-face{font-family:B;font-weight:200 800;src:url(data:font/woff2;base64,${font})}
*{box-sizing:border-box;margin:0}
body{width:1920px;height:1080px;overflow:hidden;color:#17161b;font:500 30px/1.35 B}
svg{display:block;width:100%;height:100%}
#cap{position:absolute;inset:0 0 auto;height:182px;display:grid;place-items:center;font-size:68px;font-weight:680;letter-spacing:-.035em;white-space:nowrap}
#win{position:absolute;left:120px;top:182px;width:${W}px;height:${H + 100}px;overflow:hidden;border-radius:30px 30px 0 0;background:#f5f3ef;box-shadow:0 30px 80px rgb(22 22 26/.22)}
#bar{position:relative;z-index:2;display:flex;align-items:center;gap:22px;height:64px;padding:0 26px;background:#17161b;color:#f5f3ef}
#dots{display:flex;gap:10px}#dots i{width:14px;height:14px;border-radius:50%;background:#4a4853}
#reload{display:grid;place-items:center;width:42px;height:42px;border-radius:50%}#reload svg{width:25px;height:25px}
#addr{flex:1;overflow:hidden;padding:5px 24px;border-radius:99px;background:#2f2e35;font-size:23px;white-space:nowrap}
#view{position:relative;height:${H}px;overflow:hidden}
#pg{position:absolute;left:0;top:0;width:${VW}px;height:715px;border:0;transform-origin:0 0}
#app{position:absolute;inset:0;padding:44px 76px;background:#fdfcfa;transform-origin:50% 40%}
h2{font-size:54px;font-weight:680;letter-spacing:-.035em;line-height:1}h2 small{margin-left:10px;color:#5a5750;font-size:34px;font-weight:500}
.grid{display:grid;grid-template-columns:1fr 1fr;gap:22px 40px;margin-top:34px}
.row{display:flex;align-items:center;gap:32px;height:148px;padding:0 24px;border-radius:32px;background:#f5f3ef}
.pic{position:relative;flex:none;width:122px;height:122px}.pic>svg{overflow:hidden;border-radius:50%}
.pic i{position:absolute;inset:0;opacity:0}
.row b{display:block;font-size:38px;font-weight:650;letter-spacing:-.02em}.row span{color:#5a5750;font-size:28px}
#toast{position:absolute;z-index:3;right:26px;top:84px;display:flex;align-items:center;gap:20px;padding:16px 30px 16px 16px;border-radius:26px;background:#17161b;color:#f5f3ef;font-size:29px;opacity:0}
#toast i{width:84px;height:84px}
#toast small{display:block;color:#b0adb6;font-size:23px}
#cur{position:absolute;left:0;top:0;z-index:9;width:46px;height:46px;opacity:0;filter:drop-shadow(0 4px 6px rgb(0 0 0/.35));transform-origin:4px 4px;pointer-events:none}
#outro{position:absolute;inset:0;z-index:8;display:flex;flex-direction:column;align-items:center;background:#e7e8ff;opacity:0;visibility:hidden}
.hand{display:flex;margin-top:176px}.hand>div{width:214px;height:214px;margin:0 -9px;filter:drop-shadow(0 18px 26px rgb(22 22 26/.2))}
h1{margin-top:104px;font-size:150px;font-weight:700;letter-spacing:-.045em;line-height:1}
.url{margin-top:52px;padding:14px 44px;border-radius:99px;background:#ff7a50;font-size:50px;font-weight:650;letter-spacing:-.02em}
.fine{margin-top:30px;color:#3d3b45;font-size:36px}
</style><body>
<div id="cap"><span></span></div>
<div id="win"><div id="bar"><div id="dots"><i></i><i></i><i></i></div><div id="reload"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-3-6.7L21 8M21 3v5h-5"/></svg></div><div id="addr"></div></div>
<div id="view"></div><div id="toast"><i></i><div><b></b><small>Downloaded</small></div></div></div>
<svg id="cur" viewBox="0 0 24 24"><path d="M3 2l7.5 19 2.6-8L21 10.400z" fill="#17161b" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg>
<div id="outro">${outro}</div>`

const ease = (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2)
const out = (t) => 1 - (1 - t) ** 3
const back = (t) => 1 + 2.2 * (t - 1) ** 3 + 1.2 * (t - 1) ** 2
const clamp = (v, a, b) => Math.min(b, Math.max(a, v))

/** Runs in the page: puts one frame's state on the stage and moves every animation on by `dt` ms. */
const applyFrame = ({ s, dt }) => {
  const $ = (id) => document.getElementById(id)
  const seen = (window.__seen ??= new WeakMap())
  const pg = $('pg')
  if (pg) {
    pg.style.transform = `translate(${s.tx}px,${s.ty}px) scale(${s.scale})`
    pg.style.opacity = s.page
    if (pg.contentWindow.location.href !== 'about:blank')
      $('addr').textContent = pg.contentWindow.location.href.replace('https://', '')
  } else $('app').style.transform = `scale(${s.zoom})`
  const cap = $('cap').firstElementChild
  cap.style.cssText = `opacity:${s.cap};translate:0 ${(1 - s.cap) * 26}px`
  $('cur').style.opacity = s.cur
  $('cur').style.transform = `translate(${s.sx - 6}px,${s.sy - 4}px) scale(${1 - 0.18 * s.press})`
  $('reload').style.background = `rgb(255 255 255/${0.22 * s.reload})`
  $('reload').firstElementChild.style.rotate = `${s.spin * 360}deg`
  $('toast').style.opacity = s.toast
  $('toast').style.translate = `0 ${(1 - s.toast) * -40}px`
  for (const el of document.querySelectorAll('[data-face]')) {
    const v = s[`f${el.dataset.face}-${el.dataset.i}`] ?? 0
    // The next style takes the place of this one, so no rim of the old face shows behind it.
    const next = s[`f${Number(el.dataset.face) + 1}-${el.dataset.i}`] ?? 0
    el.style.opacity = Math.min(1, Math.max(0, v * 2)) * (next > 0.7 ? 0 : 1)
    el.style.scale = 0.55 + 0.45 * v
  }
  $('outro').style.visibility = s.outro ? 'visible' : 'hidden'
  $('outro').style.opacity = s.outro
  for (const el of document.querySelectorAll('[data-card]')) {
    const k = el.dataset.card - 4
    const v = s[`c${el.dataset.card}`] ?? 0
    el.style.zIndex = 9 - Math.abs(k)
    el.style.transform = `translateY(${Math.abs(k) ** 1.5 * 10 + (1 - v) * 260}px) rotate(${k * 3.75 * v}deg) scale(${(k ? 1 : 1.12) * (0.6 + 0.4 * v)})`
    el.style.opacity = Math.min(1, Math.max(0, v * 2))
  }
  const doc = pg?.contentDocument
  let moving = 0
  for (const a of doc?.getAnimations() ?? []) {
    if (a.timeline !== doc.timeline || a.playState === 'finished') continue
    const t = seen.has(a) ? seen.get(a) + dt : 0
    if (!seen.has(a)) a.pause()
    seen.set(a, t)
    moving++
    if (t >= a.effect.getComputedTiming().endTime) a.finish()
    else a.currentTime = t
  }
  return moving
}

/** One scene: its own page, its own clip. `play` moves the state; every wait captures frames. */
async function film(browser, file, { color, caption, url, faces, play }) {
  const ctx = await browser.newContext({
    viewport: { width: 1920, height: 1080 },
    acceptDownloads: true,
    permissions: ['clipboard-read', 'clipboard-write'],
  })
  await ctx.clock.install({ time: new Date('2027-01-05T09:00:00Z') })
  await ctx.route('**/*', (route) => {
    const u = new URL(route.request().url())
    if (u.pathname === '/__film/') return route.fulfill({ body: stage, contentType: 'text/html' })
    const f = path(
      `dist${decodeURIComponent(u.pathname)}${u.pathname.endsWith('/') ? 'index.html' : ''}`,
    )
    return u.origin + '/' === SITE && existsSync(f) ? route.fulfill({ path: f }) : route.abort()
  })
  const page = await ctx.newPage()
  page.on('pageerror', (e) => console.error(`${file}: ${e.message}`))
  await page.goto(`${SITE}__film/`)
  await page.evaluate(
    ({ color, caption, url, app }) => {
      document.body.style.background = color
      document.getElementById('cap').firstElementChild.textContent = caption
      document.getElementById('view').innerHTML = url
        ? `<iframe id="pg" src="${url}"></iframe>`
        : `<div id="app">${app}</div>`
      if (!url) document.getElementById('addr').textContent = 'yourapp.com/members'
      return document.fonts.load('600 60px B')
    },
    { color, caption, url, app: url ? '' : members(faces) },
  )
  const cdp = await ctx.newCDPSession(page)
  const pg = () => page.frames()[1]
  const until = async (test, what) => {
    for (let i = 0; i < 400; i++) {
      if (await test().catch(() => false)) return
      await new Promise((r) => setTimeout(r, 25))
    }
    throw new Error(`${file}: timed out on ${what}`)
  }
  const ready = async () => {
    await until(
      () =>
        pg().evaluate(
          () =>
            document.readyState === 'complete' &&
            document.querySelector('#pg-preview')?.getAttribute('aria-busy') === 'false' &&
            !!document.querySelector('#pg-fields fieldset'),
        ),
      'the playground',
    )
    // The caret blinks in real time, which the stepped frames would turn into flicker.
    // Under a zoomed camera, Chrome's backdrop blur draws a mirrored copy of the page: dim only.
    await pg().addStyleTag({
      content:
        'input{caret-animation:manual}html{scrollbar-width:none}*,::before,::after,::backdrop{backdrop-filter:none!important}',
    })
    await pg().evaluate(() => document.fonts.ready.then(() => {}))
  }

  const s = {
    cx: VW / 2,
    cy: 357,
    zoom: 1,
    page: 1,
    cap: 0,
    cur: 0,
    x: 900,
    y: 560,
    press: 0,
    reload: 0,
    spin: 0,
    toast: 0,
    outro: 0,
  }
  let tweens = []
  let bar = null
  const dt = 1000 / FPS
  const enc = spawn(
    FFMPEG,
    [
      '-y',
      '-loglevel',
      'error',
      '-f',
      'image2pipe',
      '-c:v',
      'mjpeg',
      '-framerate',
      String(FPS),
      '-i',
      '-',
    ]
      .concat([
        '-vf',
        'scale=in_range=full:out_range=tv:in_color_matrix=bt601:out_color_matrix=bt709,format=yuv420p',
      ])
      .concat(['-c:v', 'libx264', '-preset', 'medium', '-crf', '17', '-threads', '2'])
      .concat(['-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', file]),
    { stdio: ['pipe', 'inherit', 'inherit'] },
  )
  const encoded = new Promise((ok, no) => {
    enc.on('error', no)
    enc.on('close', (code) => (code ? no(new Error(`ffmpeg exit ${code}`)) : ok()))
  })
  let frames = 0
  let shot
  let quiet = 0
  const frame = async (capture = true) => {
    tweens = tweens.filter((t) => {
      t.at += dt / 1000
      const p = clamp((t.at - t.delay) / t.secs, 0, 1)
      if (p > 0) {
        t.from ??= s[t.key] ?? 0
        s[t.key] = t.from + (t.to - t.from) * t.fn(p)
      }
      return p < 1
    })
    const scale = (W / VW) * s.zoom
    s.scale = scale
    s.tx = clamp(W / 2 - s.cx * scale, W - VW * scale, 0)
    s.ty = clamp(H / 2 - s.cy * scale, H - 715 * scale, 0)
    // The pointer lives in the playground's own coordinates, so it stays on target as the camera moves.
    s.sx = bar ? bar.x : 120 + s.tx + s.x * scale
    s.sy = bar ? bar.y : 246 + s.ty + s.y * scale
    if (url) await page.clock.runFor(Math.round(dt))
    if (url && s.cur && !bar) await page.mouse.move(s.sx, s.sy)
    const busy = tweens.length > 0
    const moving = await page.evaluate(applyFrame, { s, dt })
    quiet = busy || moving ? 0 : quiet + 1
    if (!capture) return
    // Nothing moves during a hold, so its frames repeat; one in six is still captured, for late changes.
    if (!shot || quiet < 3 || quiet % 6 === 0) {
      const { data } = await cdp.send('Page.captureScreenshot', {
        format: 'jpeg',
        quality: 96,
        optimizeForSpeed: true,
      })
      shot = Buffer.from(data, 'base64')
    }
    if (!enc.stdin.write(shot)) await new Promise((r) => enc.stdin.once('drain', r))
    frames++
  }
  const to = (key, value, secs = 0.5, fn = ease, delay = 0) =>
    tweens.push({ key, to: value, secs, fn, delay, at: 0 })
  const hold = async (secs) => {
    for (let i = Math.round(secs * FPS); i > 0; i--) await frame()
  }
  const camera = (cx, cy, zoom, secs = 0.9) => (
    to('cx', cx, secs),
    to('cy', cy, secs),
    to('zoom', zoom, secs)
  )
  const at = (sel) =>
    pg().evaluate((q) => {
      const r = document.querySelector(q).getBoundingClientRect()
      return { x: r.x + r.width / 2, y: r.y + r.height / 2 }
    }, sel)
  const move = async (sel, secs = 0.55) => {
    const p = typeof sel === 'string' ? await at(sel) : sel
    to('x', p.x, secs)
    to('y', p.y, secs)
    await hold(secs)
  }
  const press = async () => {
    to('press', 1, 0.08)
    await hold(0.1)
    to('press', 0, 0.16, out)
  }
  const click = async (sel, secs) => {
    await move(sel, secs)
    await press()
    await page.mouse.down()
    await page.mouse.up()
  }
  const idle = () =>
    until(
      () =>
        pg().evaluate(
          () => document.querySelector('#pg-preview').getAttribute('aria-busy') === 'false',
        ),
      'a style',
    )
  const style = async (id) => {
    await pg().evaluate((v) => {
      const i = document.querySelector(`input[name="style"][value="${v}"]`)
      i.checked = true
      i.dispatchEvent(new Event('change', { bubbles: true }))
    }, id)
    await idle()
  }
  const scroll = async (sel, top, secs) => {
    const [from, end] = await pg().evaluate(
      ([q, t]) => {
        const e = document.querySelector(q)
        return [e.scrollTop, Math.min(t, e.scrollHeight - e.clientHeight)]
      },
      [sel, top],
    )
    const count = Math.round(secs * FPS)
    for (let i = 1; i <= count; i++) {
      quiet = -1
      await pg().evaluate(
        ([q, t]) => (document.querySelector(q).scrollTop = t),
        [sel, from + (end - from) * ease(i / count)],
      )
      await frame()
    }
  }
  const reload = async () => {
    to('press', 1, 0.08)
    to('reload', 1, 0.08)
    await hold(0.1)
    to('press', 0, 0.16, out)
    to('spin', Math.round(s.spin) + 1, 0.7)
    to('page', 0, 0.12)
    await hold(0.2)
    await pg().evaluate(() => (window.__old = true))
    await page.evaluate(() => document.getElementById('pg').contentWindow.location.reload())
    await until(() => pg().evaluate(() => !window.__old), 'the reload')
    await ready()
    for (let i = 0; i < FPS; i++) await frame(false)
    to('spin', Math.round(s.spin + 0.3), 0.01)
    to('page', 1, 0.25)
    to('reload', 0, 0.3)
  }

  if (url) await ready()
  // Entrance animations play out before the first captured frame.
  for (let i = 0; i < FPS * 1.5; i++) await frame(false)
  to('cap', 1, 0.4, out)
  const pointer = (p) => (bar = p)
  await play({
    s,
    to,
    hold,
    camera,
    move,
    click,
    press,
    style,
    scroll,
    reload,
    pointer,
    page,
    pg,
    at,
    until,
  })
  enc.stdin.end()
  await encoded
  await ctx.close()
  return frames / FPS
}

const query = (o) => `${PG}?${new URLSearchParams(o)}`
const LOOK = { style: HERO, palette: 'electric', shape: 'squircle' }

const SCENES = [
  {
    color: '#dcd8d0',
    caption: 'Most users never upload a photo.',
    async play({ to, hold }) {
      to('zoom', 1.05, 3.6, (t) => t)
      await hold(3.4)
    },
  },
  {
    color: '#fde4d7',
    caption: 'Opaline gives each one a face from their name or email.',
    url: query({ seed: '', style: HERO }),
    async play({ to, hold, camera, click, page }) {
      to('cur', 1, 0.2)
      camera(560, 350, 1.28, 1)
      await click('#pg-seed', 0.6)
      await hold(0.15)
      for (const c of NAME) {
        await page.keyboard.type(c)
        await hold(c === ' ' ? 0.16 : 0.27)
      }
      to('cur', 0, 0.3)
      await hold(1.5)
    },
  },
  {
    color: '#f1ead2',
    caption: `${CATALOG.length} styles.`,
    url: query({ style: HERO }),
    async play({ to, hold, camera, click, style, scroll, at }) {
      to('cur', 1, 0.2)
      await click('#pg-style summary', 0.5)
      await hold(0.35)
      await scroll('.pg-list', 1e5, 2.1)
      await click('label:has(> input[value="cosmos"])', 0.5)
      to('cur', 0, 0.25)
      camera(560, 345, 1.22, 0.7)
      await hold(1)
      // The rest of the hand, in the order the voice names them: planets, monsters, robots, people.
      for (const id of [
        'peekers',
        'rovers',
        'moji',
        'inkwell',
        'morph',
        'millefiori',
        'initials',
      ]) {
        await style(id)
        await hold(0.53)
      }
      await hold(0.22)
    },
  },
  {
    color: '#d4f1eb',
    caption: 'Your brand colors and shapes.',
    url: query({ style: HERO }),
    async play({ to, hold, camera, click, scroll, pg }) {
      to('cur', 1, 0.2)
      camera(850, 440, 1.24, 0.9)
      const top = await pg().evaluate(() => {
        const side = document.querySelector('.pg-side')
        const row = (k) =>
          document.querySelector(`input[name="${k}"]`).closest('fieldset').getBoundingClientRect()
        return (
          side.scrollTop +
          Math.min(row('palette').top, row('shape').top) -
          side.getBoundingClientRect().top -
          90
        )
      })
      await scroll('.pg-side', top, 0.9)
      for (const v of ['warm', 'cool', LOOK.palette]) {
        await click(`label:has(> input[name="palette"][value="${v}"])`, 0.4)
        await hold(0.45)
      }
      await click('label:has(> input[name="shape"][value="square"])', 0.45)
      await hold(0.45)
      await click(`label:has(> input[name="shape"][value="${LOOK.shape}"])`, 0.35)
      await hold(0.95)
    },
  },
  {
    color: '#e7e8ff',
    caption: 'Same email, same face. Every time.',
    url: query(LOOK),
    async play({ to, hold, reload, pointer }) {
      const p = { x: 420, y: 420 }
      pointer(p)
      to('cur', 1, 0.2)
      const steps = Math.round(0.6 * FPS)
      for (let i = 1; i <= steps; i++) {
        p.x = 420 + (264 - 420) * ease(i / steps)
        p.y = 420 + (218 - 420) * ease(i / steps)
        to('x', i, 1 / FPS)
        await hold(1 / FPS)
      }
      await hold(0.25)
      await reload()
      await hold(1.35)
      await reload()
      await hold(1.7)
    },
  },
  {
    color: '#fde4d7',
    caption: 'One line of code. Free and open source.',
    // No other options here, so the snippet is the one short line the caption promises.
    url: query({ style: HERO }),
    async play({ s, to, hold, camera, click, page, until }) {
      s.x = 700
      s.y = 420
      to('cur', 1, 0.2)
      await click('#pg-code-menu summary', 0.6)
      camera(720, 350, 1.55, 0.8)
      to('cur', 0, 0.2)
      await hold(1.5)
      to('cur', 1, 0.2)
      await click('#pg-copy', 0.6)
      await hold(1)
      await page.keyboard.press('Escape')
      camera(720, 357, 1, 0.7)
      await click('#pg-dl-menu summary', 0.75)
      await hold(0.3)
      let saved
      page.once('download', (d) => (saved = d.suggestedFilename()))
      await click('[data-export="png"]', 0.55)
      await until(async () => saved, 'the download')
      await page.evaluate(
        ([name, svg]) => {
          document.querySelector('#toast i').innerHTML = svg
          document.querySelector('#toast b').textContent = name
        },
        [saved, draw(HERO, NAME)],
      )
      to('toast', 1, 0.4, out)
      await hold(1.6)
    },
  },
  {
    color: '#e7e8ff',
    caption: 'Give every user a face.',
    faces: true,
    async play({ to, hold }) {
      await hold(0.35)
      for (const k of CROWD.keys()) {
        MEMBERS.forEach((_, i) => to(`f${k}-${i}`, 1, 0.45, back, i * 0.06))
        await hold(k ? 1.1 : 1.35)
      }
      to('outro', 1, 0.35)
      HAND.forEach((_, i) => to(`c${i}`, 1, 0.6, back, 0.15 + Math.abs(i - 4) * 0.06))
      await hold(4)
    },
  },
]

const only = process.env.SCENE?.split(',').map(Number)
const list = SCENES.map((s, i) => [s, i]).filter(([, i]) => !only || only.includes(i + 1))
const tmp = mkdtempSync(join(tmpdir(), 'opaline-video-'))
const browser = await chromium.launch()
try {
  const queue = [...list]
  const secs = []
  await Promise.all(
    Array.from({ length: Math.max(1, Math.min(6, availableParallelism() >> 1)) }, async () => {
      for (let job; (job = queue.shift());)
        secs[job[1]] = await film(browser, join(tmp, `${job[1]}.mp4`), job[0])
    }),
  )
  const total = secs.reduce((a, b) => a + b, 0)
  if (!only && (total < 30 || total > 45))
    throw new Error(`${total.toFixed(1)}s is outside 30 to 45s`)
  writeFileSync(join(tmp, 'list.txt'), list.map(([, i]) => `file '${i}.mp4'`).join('\n'))
  const sound = !only && existsSync(AUDIO)
  const r = spawnSync(
    FFMPEG,
    ['-y', '-loglevel', 'error', '-f', 'concat', '-i', join(tmp, 'list.txt')]
      .concat(sound ? ['-i', AUDIO, '-map', '0:v', '-map', '1:a'] : [])
      .concat(['-c', 'copy', '-movflags', '+faststart', OUT]),
    { stdio: 'inherit' },
  )
  if (r.status !== 0) throw new Error('ffmpeg could not join the scenes')
  console.log(
    `${OUT}\n${total.toFixed(1)}s: ${list.map(([, i]) => secs[i].toFixed(2)).join(' + ')}`,
  )
} finally {
  await browser.close()
  rmSync(tmp, { recursive: true, force: true })
}
