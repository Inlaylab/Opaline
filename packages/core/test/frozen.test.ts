import { readFileSync } from 'node:fs'
import { expect, test } from 'vitest'
import { STYLES } from '../src/all.ts'
import { FROZEN_CASES, frozenDigest, frozenKey } from './frozen-cases.ts'

const manifest: Record<string, string> = JSON.parse(
  readFileSync(new URL('./frozen-2.json', import.meta.url), 'utf8'),
)

for (const name of Object.keys(STYLES))
  test(`2.x output is frozen: ${name}`, () => {
    const changed = FROZEN_CASES.filter(([n]) => n === name)
      .map(([n, opts, seeds]) => [frozenKey(n, opts), frozenDigest(n, opts, seeds)] as const)
      .filter(([key, digest]) => manifest[key] !== digest)
      .map(([key]) => key)
    expect(
      changed,
      `Output changed for ${name}. The same seed and options must give the same SVG for all of 2.x; ` +
        `changing it is a breaking change that needs a major version and \`pnpm --filter @inlaylab/opaline freeze\`.`,
    ).toEqual([])
  })

test('the frozen cases still cover everything the manifest locks', () => {
  // Removing a style or an option value must not quietly shrink the guarantee.
  const keys = FROZEN_CASES.map(([name, opts]) => frozenKey(name, opts))
  expect(keys.sort()).toEqual(Object.keys(manifest).sort())
})
