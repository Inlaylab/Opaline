// Measures how varied each style is, for the site's "How many avatars?" page: draws up to 100,000
// seeds per style and counts the pairs whose drawings match. It writes
// apps/docs/src/data/variety.json. For a new style, `pnpm --filter @inlaylab/opaline uniqueness <id>`
// measures that one and keeps the rest; without an id it measures them all, in several minutes.
import { execFile } from 'node:child_process'
import { createHash } from 'node:crypto'
import { readFileSync, writeFileSync } from 'node:fs'
import { availableParallelism } from 'node:os'
import { fileURLToPath } from 'node:url'
import { promisify } from 'node:util'
import { STYLES as ALL } from '../src/all.ts'
import { createAvatar, type Style } from '../src/index.ts'
import { bareSvg, figure, type Figure } from './variety.ts'

const N = 100_000
// 1,000 matches put the estimate within a few percent; more seeds would only take longer.
const ENOUGH = 1000
const FILE = new URL('../../../apps/docs/src/data/variety.json', import.meta.url)
const STYLES: Record<string, Style<any>> = ALL
type Count = { n: number; pairs: number }

// Seeds shaped like real ones: emails, display names and opaque IDs.
const seed = (i: number) =>
  i % 3 === 0
    ? `user${i}@example.com`
    : i % 3 === 1
      ? `Person ${i}`
      : `id_${((i * 2654435761) >>> 0).toString(36)}`

function count(style: Style<any>): Count {
  const seen = new Map<string, number>()
  let n = 0
  let pairs = 0
  while (n < N && pairs < ENOUGH) {
    const svg = bareSvg(createAvatar(style, { seed: seed(n++) }).svg)
    const key = createHash('sha1').update(svg).digest('base64')
    const before = seen.get(key) ?? 0
    pairs += before
    seen.set(key, before + 1)
  }
  return { n, pairs }
}

const [first, ...rest] = process.argv.slice(2)
if (first === '--count') {
  console.log(JSON.stringify(count(STYLES[rest[0]!]!)))
} else {
  // Initials shows the seed's letters, so its variety depends on the names, not on the style.
  const ids = Object.keys(STYLES).filter((id) => id !== 'initials')
  const queue = first ? [first, ...rest] : [...ids]
  const unknown = queue.filter((id) => !ids.includes(id))
  if (unknown.length) throw new Error(`Cannot measure ${unknown.join(', ')}`)
  const figures: Record<string, Figure> = first ? JSON.parse(readFileSync(FILE, 'utf8')) : {}
  const run = promisify(execFile)
  const worker = async () => {
    for (let id = queue.shift(); id; id = queue.shift()) {
      const { stdout } = await run(process.execPath, [
        ...process.execArgv,
        fileURLToPath(import.meta.url),
        '--count',
        id,
      ])
      const { n, pairs } = JSON.parse(stdout) as Count
      figures[id] = figure(n, pairs)
      console.log(`${id.padEnd(11)} ${pairs} matching pairs in ${n} ${JSON.stringify(figures[id])}`)
    }
  }
  // Two cores stay free for the rest of the machine. A failed style rejects before anything is written.
  await Promise.all(Array.from({ length: Math.max(1, availableParallelism() - 2) }, worker))
  writeFileSync(
    FILE,
    JSON.stringify(Object.fromEntries(ids.map((id) => [id, figures[id]])), null, 2) + '\n',
  )
}
