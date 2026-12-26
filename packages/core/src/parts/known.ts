/** `key` if it names an own entry of `table`, else undefined. Runtime strings (HTML attributes, CMS data) can be anything. */
export const known = <T extends object>(table: T, key: unknown): keyof T | undefined =>
  typeof key === 'string' && Object.hasOwn(table, key) ? (key as keyof T) : undefined

/** Draws from `list` always, so a set option never shifts later draws; `asked` wins when the list has it. */
export function drawOr<T extends string | number | boolean>(
  g: { pick<U>(items: readonly U[]): U },
  asked: unknown,
  list: readonly T[],
): T {
  const drawn = g.pick(list)
  return list.includes(asked as T) ? (asked as T) : drawn
}
