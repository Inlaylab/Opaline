// Distinct seeded values per pick over N seeds: node --experimental-strip-types scripts/pools.ts <style> [n]
import { createAvatar } from '../src/index.ts'
const [name, n = '3000'] = process.argv.slice(2)
const mod = await import(`../src/styles/${name}.ts`)
const style = mod[name!]
const seen: Record<string, Set<string>> = {}
for (let i = 0; i < +n; i++) {
  const j = createAvatar(style, { seed: `p-${i}` }).toJSON() as Record<string, unknown>
  for (const [k, v] of Object.entries(j)) (seen[k] ??= new Set()).add(JSON.stringify(v))
}
for (const [k, s] of Object.entries(seen)) if (s.size < 200) console.log(k, s.size)
