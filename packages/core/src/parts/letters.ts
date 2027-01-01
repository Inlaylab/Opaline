/** The font stack for letters drawn in an avatar. */
export const FONT = 'system-ui,-apple-system,Segoe UI,Roboto,sans-serif'

const WORDS = /[\s._+-]+/
const STARTS_WITH_LETTER = /^[\p{L}\p{N}]/u

/**
 * The letters an initials avatar shows. `text` wins when it has any; otherwise the first letter
 * of the first and last word of the seed (the part before `@` for an email). Code points, not
 * graphemes: grapheme rules follow each engine's Unicode tables, so they could differ by browser.
 */
export function letters(seed: string, text?: string): string {
  const own = typeof text === 'string' ? text.trim() : ''
  if (own) return Array.from(own).slice(0, 3).join('')
  const at = seed.lastIndexOf('@')
  const words = (at > 0 ? seed.slice(0, at) : seed)
    .split(WORDS)
    .filter((w) => STARTS_WITH_LETTER.test(w))
  if (!words.length) return ''
  const first = Array.from(words[0]!)[0]!
  const last = words.length > 1 ? Array.from(words[words.length - 1]!)[0]! : ''
  return (first + last).toUpperCase()
}
