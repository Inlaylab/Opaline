import { resolve } from 'node:path'
import preset from '@size-limit/preset-small-lib'
import sizeLimit from 'size-limit'
import { CATALOG } from './catalog'

const dist = (id: string) => resolve(process.cwd(), `../../packages/core/dist/${id}.js`)
const sizes = await sizeLimit(preset, {
  cwd: process.cwd(),
  checks: CATALOG.map(({ id }) => ({
    files: [dist('index'), dist(id)],
    import: { [dist('index')]: '{ createAvatar }', [dist(id)]: `{ ${id} }` },
    gzip: true,
  })),
} as never)

/** Gzipped KB of `createAvatar` plus one style, measured at build time the way `pnpm size` does. */
export const SIZES: Record<string, string> = Object.fromEntries(
  CATALOG.map(({ id }, i) => [id, (sizes[i]!.size! / 1000).toFixed(1)]),
)
