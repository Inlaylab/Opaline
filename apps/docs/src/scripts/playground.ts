import { siteHue } from './hue'
import { createAvatar } from '@inlaylab/opaline'
import { toPng } from '@inlaylab/opaline/png'
import { randomHero } from './heroes'
import { STYLES, inCrowd } from './styles'
import { LOOKS, LOOK_FIELDS } from '../data/looks'
/** Styles that always fill a tile, so their shape defaults to circle and they have no face. */
const TILED = new Set(['aura', 'initials'])
/** Every control, by name. Its value is `#pg-<name>` (input or select) or the checked `pg-<name>` radio. */
const FIELDS = [
  'seed',
  'style',
  'finish',
  'palette',
  'expression',
  'body',
  'accessory',
  'form',
  'shape',
  'text',
  'gform',
  'animal',
  'coat',
  'object',
  'scheme',
  'face',
  'status',
  'size',
]
/** Aura and Initials keep their sheen; Cosmos glows on its own; Folk and Doodle are line drawings. */
const NO_FINISH = new Set(['aura', 'initials', 'cosmos', 'folk', 'doodle'])
/** Pip has pill eyes; Folk and Doodle have their own faces (the Face control). */
const NO_EXPRESSION = new Set(['aura', 'initials', 'pip', 'folk', 'doodle'])
/** Folk and Doodle sit on a square tile unless told otherwise, and can drop it (`none`). */
const PERSONA = new Set(['folk', 'doodle'])
const DEFAULTS: Record<string, string> = { seed: 'Starfire', style: 'gradient', size: '64' }
/** Which core option each tile group sets. Gradient's form and the persona faces have their own controls. */
const TILE_KEY: Record<string, string> = {
  palette: 'palette',
  gform: 'form',
  body: 'body',
  accessory: 'accessory',
  form: 'form',
  animal: 'animal',
  object: 'object',
  scheme: 'scheme',
  expression: 'expression',
  face: 'expression',
}

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T
const control = (name: string) => {
  const el = document.getElementById(`pg-${name}`)
  return el instanceof HTMLInputElement || el instanceof HTMLSelectElement ? el : null
}
const radios = (name: string) => [
  ...document.querySelectorAll<HTMLInputElement>(`input[type="radio"][name="pg-${name}"]`),
]

function field(name: string): string {
  return control(name)?.value ?? radios(name).find((r) => r.checked)?.value ?? ''
}

/** Sets a control. Values that are not one of its options are ignored, never injected. */
function setField(name: string, v: string): void {
  const el = control(name)
  if (el instanceof HTMLSelectElement) {
    if ([...el.options].some((o) => o.value === v)) el.value = v
  } else if (el) el.value = v.slice(0, el.maxLength > 0 ? el.maxLength : 200)
  else {
    const r = radios(name).find((x) => x.value === v)
    if (r) r.checked = true
  }
}

type Opts = Record<string, string | number | undefined>

/** The options the user set, leaving out defaults so snippets stay short. */
function chosen(): { style: string; opts: Opts } {
  const style = field('style')
  const opts: Opts = {}
  const set = (key: string) => {
    const v = field(key)
    if (v) opts[key] = v
  }
  if (style === 'plush' && field('finish')) opts.material = field('finish')
  else if (!NO_FINISH.has(style)) set('finish')
  if (!NO_EXPRESSION.has(style)) set('expression')
  set('palette')
  if (style === 'clay') set('body')
  if (style === 'plush') set('accessory')
  if (style === 'pip') set('form')
  if (style === 'gradient' && field('gform')) opts.form = field('gform')
  if (style === 'critters') (set('animal'), set('coat'))
  if (style === 'cosmos') set('object')
  if (PERSONA.has(style)) {
    set('scheme')
    if (field('face')) opts.expression = field('face')
  }
  set('status')
  if (field('shape') !== 'none' || PERSONA.has(style)) set('shape')
  if (style === 'initials' && field('text').trim()) opts.text = field('text')
  return { style, opts }
}

/** The link to exactly this avatar: only what differs from the defaults, so links stay short. */
function link(): string {
  const params = new URLSearchParams()
  const { style, opts } = chosen()
  const all: Record<string, string> = { seed: field('seed'), style, size: field('size') }
  for (const [k, v] of Object.entries(opts)) all[k] = String(v)
  // Gradient's form and the persona faces have controls of their own.
  if (style === 'gradient' && opts.form) ((all.gform = String(opts.form)), delete all.form)
  if (PERSONA.has(style) && opts.expression)
    ((all.face = String(opts.expression)), delete all.expression)
  for (const key of FIELDS)
    if (all[key] !== undefined && all[key] !== (DEFAULTS[key] ?? '')) params.set(key, all[key]!)
  const q = params.toString()
  return `${location.pathname}${q ? `?${q}` : ''}${location.hash}`
}

function readLink(): void {
  const params = new URLSearchParams(location.search)
  for (const name of FIELDS) {
    const v = params.get(name)
    if (v !== null) setField(name, v)
  }
}

function reset(): void {
  for (const name of FIELDS) {
    const el = control(name)
    if (el) el.value = DEFAULTS[name] ?? ''
    else for (const r of radios(name)) r.checked = r.value === (DEFAULTS[name] ?? '')
  }
}

const fileName = (ext: string) =>
  `${(field('seed') || 'avatar').replace(/[^\w.-]+/g, '_').slice(0, 60)}.${ext}`

function download(blob: Blob, name: string): void {
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = name
  a.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

/** Shows `text` on a button for a moment, then its label again. */
function flash(id: string, text: string): void {
  const b = $(id)
  const label = b.dataset.label ?? (b.dataset.label = b.textContent ?? '')
  b.textContent = text
  setTimeout(() => (b.textContent = label), 1400)
}

/** A JS string literal: safe inside `{…}` in JSX and Svelte, whatever the seed holds. */
const js = (v: string) => JSON.stringify(v)
/** Single-quoted literal for expressions inside a double-quoted attribute, so the example avoids &quot;. */
const jsq = (v: string) =>
  `'${JSON.stringify(v).slice(1, -1).replace(/\\"/g, '"').replace(/'/g, "\\'")}'`
/** Escapes text for a double-quoted HTML attribute. */
const html = (v: string) => v.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
const attrs = (opts: Opts, fmt: (k: string, v: string) => string) =>
  Object.entries(opts)
    .map(([k, v]) => ' ' + fmt(k, String(v)))
    .join('')

function snippet(fw: string, seed: string, style: string, opts: Opts, size: number): string {
  const imp = `import { ${style} } from '@inlaylab/opaline/${style}'`
  const sz = size === 64 ? '' : String(size)
  // `text` is typed by the user, so attribute values are escaped like the seed.
  const plain = (k: string, v: string) => `${k}="${html(v)}"`
  switch (fw) {
    case 'element':
      return `<script type="module">import '@inlaylab/opaline-element'</script>\n\n<opaline-avatar seed="${html(seed)}" look="${style}"${sz ? ` size="${sz}"` : ''}${attrs(opts, plain)}></opaline-avatar>`
    case 'react':
      return `import { Avatar } from '@inlaylab/opaline-react'\n${imp}\n\n<Avatar seed={${js(seed)}} look={${style}}${sz ? ` size={${sz}}` : ''}${attrs(opts, plain)} />`
    case 'vue':
      return `<script setup>\nimport { Avatar } from '@inlaylab/opaline-vue'\n${imp}\n</script>\n\n<template>\n  <Avatar :seed="${html(jsq(seed))}" :look="${style}"${sz ? ` :size="${sz}"` : ''}${attrs(opts, plain)} />\n</template>`
    case 'svelte':
      return `<script>\n  import { Avatar } from '@inlaylab/opaline-svelte'\n  ${imp}\n</script>\n\n<Avatar seed={${js(seed)}} look={${style}}${sz ? ` size={${sz}}` : ''}${attrs(opts, plain)} />`
    case 'angular':
      return `import { Component } from '@angular/core'\nimport { OpalineAvatar } from '@inlaylab/opaline-angular'\n${imp}\n\n@Component({\n  selector: 'app-user-avatar',\n  imports: [OpalineAvatar],\n  template: \`\n    <op-avatar [seed]="${html(jsq(seed)).replace(/[`\\$]/g, '\\$&')}" [look]="${style}"${sz ? ` [size]="${sz}"` : ''}${attrs(opts, plain)} />\n  \`,\n})\nexport class UserAvatar {\n  protected readonly ${style} = ${style}\n}`
    default:
      return `import { createAvatar } from '@inlaylab/opaline'\n${imp}\n\ncreateAvatar(${style}, ${JSON.stringify({ seed, ...(sz ? { size } : {}), ...opts }, null, 2)}).svg`
  }
}

/** Draws each tile as the avatar would look with that one value, everything else as chosen. */
function drawTiles(look: (typeof STYLES)[string], seed: string, opts: Opts): void {
  for (const el of document.querySelectorAll<HTMLElement>('[data-tile]')) {
    // Hidden groups and closed drawers wait until they are shown.
    if (el.closest('[hidden], details:not([open])')) continue
    const key = TILE_KEY[el.dataset.tile!]!
    const o: Opts = { ...opts }
    delete o[key]
    if (el.dataset.val) o[key] = el.dataset.val
    el.innerHTML = createAvatar(look, {
      seed,
      ...o,
      size: 56,
      instance: `t${el.dataset.tile}${el.dataset.val}`,
    }).svg
  }
}

function lookOpts(preset: Record<string, string>, style: string): Opts {
  const o: Opts = {}
  for (const k of LOOK_FIELDS) if (preset[k]) o[k] = preset[k]
  if (style === 'plush' && o.finish) ((o.material = o.finish), delete o.finish)
  return o
}

function drawLooks(look: (typeof STYLES)[string], seed: string, opts: Opts): void {
  const style = field('style')
  const base: Opts = { ...opts }
  for (const k of [...LOOK_FIELDS, 'material']) delete base[k]
  $('pg-looks')
    .querySelectorAll<HTMLButtonElement>('[data-look]')
    .forEach((b) => {
      const preset = LOOKS[Number(b.dataset.look)]![1]
      b.querySelector('span')!.innerHTML = createAvatar(look, {
        seed,
        ...base,
        ...lookOpts(preset, style),
        size: 56,
        instance: `l${b.dataset.look}`,
      }).svg
      b.setAttribute(
        'aria-pressed',
        String(LOOK_FIELDS.every((k) => field(k) === (preset[k] ?? ''))),
      )
    })
}

let tab = 'core'
let lastSvg = ''

function render(): void {
  const seed = field('seed')
  const size = Number(field('size'))
  const { style, opts } = chosen()
  const look = STYLES[style]!
  // The light pane carries the plain output; every other copy needs an instance so IDs never clash.
  const avatar = createAvatar(look, { seed, ...opts, size: 176 })
  // The site accent follows the seed's hue, like every style does.
  document.documentElement.style.setProperty(
    '--hue',
    String(siteHue(avatar.toJSON().hue as number)),
  )
  $('pg-light').innerHTML = avatar.svg
  $('pg-dark').innerHTML = createAvatar(look, { seed, ...opts, size: 176, instance: 'd' }).svg
  for (const el of document.querySelectorAll<HTMLElement>('[data-at]'))
    el.innerHTML = createAvatar(look, {
      seed,
      ...opts,
      size: Number(el.dataset.at),
      instance: `z${el.dataset.at}`,
    }).svg
  // The dock draws every style for the current seed.
  for (const el of document.querySelectorAll<HTMLElement>('[data-thumb]'))
    el.innerHTML = createAvatar(STYLES[el.dataset.thumb!]!, {
      seed,
      size: 52,
      instance: 't',
      ...inCrowd(el.dataset.thumb!),
    } as never).svg
  lastSvg = createAvatar(look, { seed, ...opts, size }).svg
  $('pg-code').textContent =
    tab === 'svg'
      ? lastSvg
      : tab === 'json'
        ? JSON.stringify(avatar.toJSON(), null, 2)
        : snippet(tab, seed, style, opts, size)
  $('pg-body-field').hidden = style !== 'clay'
  $('pg-text-field').hidden = style !== 'initials'
  $('pg-accessory-field').hidden = style !== 'plush'
  $('pg-form-field').hidden = style !== 'pip'
  $('pg-gform-field').hidden = style !== 'gradient'
  $('pg-animal-field').hidden = style !== 'critters'
  $('pg-coat-field').hidden = style !== 'critters'
  $('pg-object-field').hidden = style !== 'cosmos'
  $('pg-scheme-field').hidden = !PERSONA.has(style)
  $('pg-face-field').hidden = !PERSONA.has(style)
  $('pg-shape-none').hidden = !PERSONA.has(style)
  $('pg-finish-field').hidden = NO_FINISH.has(style)
  $('pg-expression-field').hidden = NO_EXPRESSION.has(style)
  // The first shape option is each style's own default: a circle tile, or no tile at all.
  $('pg-shape-default').textContent = TILED.has(style)
    ? 'Circle'
    : PERSONA.has(style)
      ? 'Square'
      : 'None'
  // After the groups show or hide, so a newly shown group is drawn at once.
  drawTiles(look, seed, opts)
  drawLooks(look, seed, opts)
  const name = document.querySelector(`input[name="pg-style"][value="${style}"]`)?.closest('label')
  $('pg-style-name').textContent = name?.querySelector('.dock-name')?.textContent ?? style
  $('pg-style-hint').textContent = name?.dataset.hint ?? ''
  $('pg-palette-name').textContent = field('palette') || 'vivid'
  $('pg-expression-name').textContent = field('expression') || 'seeded'
  $('pg-face-name').textContent = field('face') || 'seeded'
  const hue = avatar.toJSON().hue
  const bytes = new TextEncoder().encode(lastSvg)
  const caption = `${style}, ${size}px, hue ${hue}°, ${bytes.length.toLocaleString('en')} bytes`
  $('pg-caption').textContent = caption
  // The checksum is measured, not stored: the same bytes give the same sum on every machine.
  crypto.subtle
    ?.digest('SHA-256', bytes)
    .then((buf) => {
      if ($('pg-caption').textContent !== caption) return
      const hex = [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('')
      $('pg-caption').textContent = `${caption}, sha256 ${hex.slice(0, 12)}`
    })
    .catch(() => {})
  // The address bar always holds a link to what is on screen.
  if (link() !== location.pathname + location.search + location.hash)
    history.replaceState(history.state, '', link())
}

export function initPlayground(): void {
  $('pg-looks').innerHTML = LOOKS.map(
    ([name], i) =>
      `<button type="button" class="tile" data-look="${i}" aria-label="${name}" title="${name}"><span></span></button>`,
  ).join('')
  $('pg-looks').addEventListener('click', (e) => {
    const b = (e.target as HTMLElement).closest<HTMLElement>('[data-look]')
    if (!b) return
    const preset = LOOKS[Number(b.dataset.look)]![1]
    for (const k of LOOK_FIELDS) setField(k, preset[k] ?? '')
    render()
  })
  for (const d of document.querySelectorAll('details')) d.addEventListener('toggle', () => render())
  readLink()
  const controls = $('pg-controls')
  controls.addEventListener('input', render)
  controls.addEventListener('change', render)
  // Enter in the seed field must not reload the page.
  controls.addEventListener('submit', (e) => e.preventDefault())
  // Export size sits under the code, outside the form: without this the caption, code and PNG kept
  // the old size until some other control re-rendered, and that late re-render could shift the
  // buttons between mouse down and up, so a PNG click was lost.
  $('pg-size').addEventListener('change', render)
  $('pg-shuffle').addEventListener('click', () => {
    setField('seed', randomHero(field('seed')))
    render()
  })
  for (const r of document.querySelectorAll<HTMLInputElement>('input[name="pg-view"]'))
    r.addEventListener('change', () => ($('pg-preview').dataset.view = r.value))
  // Design and Code share the panel. Tiles skip drawing while hidden, so showing them draws them.
  for (const r of document.querySelectorAll<HTMLInputElement>('input[name="pg-panel"]'))
    r.addEventListener('change', () => {
      $('pg-code-pane').hidden = r.value !== 'code'
      $('pg-design-pane').hidden = r.value === 'code'
      render()
    })
  $('pg-reset').addEventListener('click', () => {
    reset()
    render()
  })
  $('pg-tabs').addEventListener('click', (e) => {
    const b = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-tab]')
    if (!b) return
    tab = b.dataset.tab!
    for (const x of $('pg-tabs').querySelectorAll('[data-tab]'))
      x.setAttribute('aria-selected', String(x === b))
    render()
  })
  $('pg-copy').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText($('pg-code').textContent ?? '')
      flash('pg-copy', 'Copied')
    } catch {
      flash('pg-copy', 'Copy failed')
    }
  })
  $('pg-share').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(new URL(link(), location.href).href)
      flash('pg-share', 'Link copied')
    } catch {
      flash('pg-share', 'Copy failed')
    }
  })
  $('pg-download').addEventListener('click', () =>
    download(new Blob([lastSvg], { type: 'image/svg+xml' }), fileName('svg')),
  )
  $('pg-png').addEventListener('click', async () => {
    try {
      download(await toPng(lastSvg), fileName('png'))
    } catch {
      flash('pg-png', 'PNG failed')
    }
  })
  render()
}
