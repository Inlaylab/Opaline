import { readFileSync } from 'node:fs'
import { defineConfig } from 'tsdown'

// One entry per style, read from src/all.ts so a new style needs one line there and nowhere else here.
const styles = [
  ...readFileSync('src/all.ts', 'utf8').matchAll(/from '\.\/styles\/([\w-]+)\.ts'/g),
].map((m) => m[1]!)

export default defineConfig({
  entry: {
    index: 'src/index.ts',
    all: 'src/all.ts',
    raster: 'src/raster.ts',
    ...Object.fromEntries(styles.map((s) => [s, `src/styles/${s}.ts`])),
  },
  format: 'esm',
  platform: 'neutral',
  dts: true,
  clean: true,
  // A third less code to install and to load from a CDN. Bundlers see the same exports.
  minify: true,
})
