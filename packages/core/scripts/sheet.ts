// A contact sheet of one style as a PNG, for checking art by eye: 24 seeds, a row per option value,
// a row per colour preset, and the seeds again at 24px on light and dark.
// `node --experimental-strip-types scripts/sheet.ts <style> [out.png] [options json]`
import { readdirSync } from 'node:fs'
import { createRequire } from 'node:module'
import { join } from 'node:path'
import { createAvatar, escapeXml, type Style } from '../src/index.ts'

const name = process.argv[2]
if (!name) throw new Error('usage: sheet.ts <style> [out.png]')
const out = process.argv[3] ?? `sheet-${name}.png`
// Options applied to every cell, such as `{"terrain":"dunes"}`.
const fixed = JSON.parse(process.argv[4] ?? '{}') as Record<string, unknown>
const mod = (await import(`../src/styles/${name}.ts`)) as Record<string, unknown>
const style = Object.values(mod).find(
  (v): v is Style<any> =>
    !!v && typeof v === 'object' && 'render' in v && (v as Style).name === name,
)
if (!style) throw new Error(`no style named ${name}`)

const SEEDS = [
  'ada',
  'rhea@acme.io',
  'kofi',
  'mei',
  'noor',
  'sam',
  'lucia.r',
  'tomasz',
  'priya',
  'jonah',
  'amara',
  'ken',
  'olu',
  'sofia',
  'idris',
  'hana',
  'marco',
  'yuki',
  'dev@studio.co',
  'lena',
  'femi',
  'arjun',
  'zoe',
  'bo',
]
const C = 84
const COLS = 12
let y = 10
let n = 0
let body = ''
const cell = (x: number, yy: number, size: number, o: Record<string, unknown>, label?: string) => {
  const svg = createAvatar(style, { size, instance: `c${n++}`, ...fixed, ...o } as never).svg
  body += svg.replace('<svg ', `<svg x="${x}" y="${yy}" `)
  if (label)
    body += `<text x="${x + size / 2}" y="${yy + size + 11}" font-size="10" text-anchor="middle" font-family="sans-serif">${escapeXml(label.slice(0, 14))}</text>`
}
const row = (title: string, items: [Record<string, unknown>, string][], size = 72) => {
  body += `<text x="10" y="${y + 12}" font-size="12" font-weight="700" font-family="sans-serif">${escapeXml(title)}</text>`
  y += 18
  items.forEach(([o, l], i) => {
    if (i && i % COLS === 0) y += size + 18
    cell(10 + (i % COLS) * C, y, size, o, l)
  })
  y += size + 22
}
row(
  'Seeds',
  SEEDS.map((s) => [{ seed: s }, s]),
)
for (const [o, vals] of Object.entries(style.options ?? {}))
  row(
    `${o} (${vals.length})`,
    vals.map((v) => [{ seed: 'ada', [o]: v }, String(v)]),
  )
y += 34
body += `<rect x="0" y="${y}" width="${COLS * C + 20}" height="44" fill="#1d1b22"/>`
SEEDS.forEach((s, i) => {
  cell(10 + i * 30, y + 10, 24, { seed: s })
  cell(10 + i * 30, y - 24, 24, { seed: s })
})
y += 54
const W = COLS * C + 20
const sheet = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${y}" viewBox="0 0 ${W} ${y}"><rect width="${W}" height="${y}" fill="#f4f2ee"/>${body}</svg>`

// sharp is installed for the docs site, not this package: find it in the store.
const store = join(import.meta.dirname, '../../../node_modules/.pnpm')
const dir = readdirSync(store).find((d) => d.startsWith('sharp@'))!
const sharp = createRequire(import.meta.url)(join(store, dir, 'node_modules/sharp'))
await sharp(Buffer.from(sheet), { density: 96 }).png().toFile(out)
console.log(out)
