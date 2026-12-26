// Backs the site's "100,000 users, 100,000 different avatars" claim: draws N avatars per style from
// N different seeds and counts distinct SVGs. The ceiling is the 32-bit seed hash (about 4.3 billion
// faces per style), so expect about N² / 2³³ repeats: ~1 at 100,000, ~116 at 1,000,000. `pnpm --filter @inlaylab/opaline uniqueness [N]`.
import { createHash } from 'node:crypto'
import { createAvatar, type Style } from '../src/index.ts'
import { STYLES as ALL } from '../src/all.ts'

const N = Number(process.argv[2] ?? 100_000)
// Initials shows the seed's letters on a hue: two people with the same letters and a close hue look
// alike by design, so it is left out of the claim.
const STYLES: Style<any>[] = Object.values(ALL).filter((s) => s.name !== 'initials')
// The 32-bit hash gives about N² / 2³³ repeats by chance; allow three times that.
const SLACK = Math.ceil(((N * N) / 2 ** 33) * 3)
// Seeds shaped like real ones: emails, display names and opaque IDs.
const seed = (i: number) =>
  i % 3 === 0
    ? `user${i}@example.com`
    : i % 3 === 1
      ? `Person ${i}`
      : `id_${((i * 2654435761) >>> 0).toString(36)}`

let ok = true
for (const style of STYLES) {
  const seen = new Set<string>()
  for (let i = 0; i < N; i++)
    seen.add(
      createHash('sha1')
        .update(createAvatar(style, { seed: seed(i) }).svg)
        .digest('base64'),
    )
  ok &&= N - seen.size <= SLACK
  console.log(
    `${style.name.padEnd(10)} ${seen.size.toLocaleString('en')} distinct of ${N.toLocaleString('en')}`,
  )
}
process.exit(ok ? 0 : 1)
