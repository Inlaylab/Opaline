// Writes test/frozen-2.json: the checksums that lock all of 2.x. Run it only for a new major version,
// or to add cases for a new style or option value; a changed output in 2.x is a bug, not a new manifest.
import { writeFileSync } from 'node:fs'
import { FROZEN_CASES, frozenDigest, frozenKey } from '../test/frozen-cases.ts'

const out: Record<string, string> = {}
for (const [name, opts, seeds] of FROZEN_CASES)
  out[frozenKey(name, opts)] = frozenDigest(name, opts, seeds)
writeFileSync(
  new URL('../test/frozen-2.json', import.meta.url),
  JSON.stringify(out, null, 2) + '\n',
)
console.log(`froze ${Object.keys(out).length} cases`)
