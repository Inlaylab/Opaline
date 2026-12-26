import { createHash } from 'node:crypto'
import { STYLES } from '../src/all.ts'
import { createAvatar } from '../src/index.ts'

/** 100 seeds in the shapes real apps pass: emails, names, IDs, numbers, unicode. */
export const FROZEN_SEEDS: readonly string[] = Array.from({ length: 100 }, (_, i) =>
  i % 5 === 0
    ? `user${i}@example.com`
    : i % 5 === 1
      ? `Person ${String.fromCharCode(65 + (i % 26))}${i}`
      : i % 5 === 2
        ? `id_${(i * 2654435761).toString(36)}`
        : i % 5 === 3
          ? String(i * 7919)
          : `Zoë Nguyễn ${i} 😀`,
)

/**
 * What 2.x locks, built from `STYLES` so a new style or option value is covered without a hand list:
 * every style's default at all 100 seeds, then each option value alone at the first 10.
 */
export const FROZEN_CASES: readonly (readonly [string, object, readonly string[]])[] =
  Object.entries(STYLES).flatMap(([name, style]) => [
    [name, {}, FROZEN_SEEDS] as const,
    ...Object.entries((style.options ?? {}) as Record<string, readonly unknown[]>).flatMap(
      ([key, values]) =>
        values.map((v) => [name, { [key]: v }, FROZEN_SEEDS.slice(0, 10)] as const),
    ),
  ])

export const frozenKey = (name: string, opts: object): string => `${name} ${JSON.stringify(opts)}`

/** One checksum over every seed's SVG for a case. */
export function frozenDigest(name: string, opts: object, seeds: readonly string[]): string {
  const style = STYLES[name as keyof typeof STYLES] as never
  const h = createHash('sha256')
  for (const seed of seeds) h.update(createAvatar(style, { ...opts, seed }).svg).update('\n')
  return h.digest('hex').slice(0, 16)
}
