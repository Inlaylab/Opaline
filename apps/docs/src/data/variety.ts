import { CATALOG } from './catalog'
import MEASURED from './variety.json'

const FIGURES = MEASURED as Record<string, { about?: number; over?: number }>

const inWords = (n: number) =>
  n >= 1e9
    ? `${n / 1e9} billion`
    : n >= 1e6
      ? `${Number((n / 1e6).toPrecision(3))} million`
      : n.toLocaleString('en')

/**
 * How many equally likely avatars each style acts like, and the team size at which two people are
 * as likely as not to match. Measured by packages/core/scripts/uniqueness.ts. Initials has none.
 */
export const VARIETY: Record<string, { text: string; team: string } | undefined> =
  Object.fromEntries(
    CATALOG.filter((s) => s.id !== 'initials').map(({ id }) => {
      const { about, over } = FIGURES[id] ?? {}
      const n = about ?? over
      if (!n)
        throw new Error(
          `No variety figure for ${id}. Run pnpm --filter @inlaylab/opaline uniqueness ${id}`,
        )
      const word = about ? 'about' : 'more than'
      // The birthday problem: matches reach even odds near 1.18 × √n people.
      const team = 1.18 * Math.sqrt(n)
      const unit = 10 ** (Math.floor(Math.log10(team)) - 1)
      const people = (about ? Math.round(team / unit) : Math.floor(team / unit)) * unit
      return [id, { text: `${word} ${inWords(n)}`, team: `${word} ${inWords(people)}` }]
    }),
  )
/** What a style page says for Initials. */
export const BY_NAME = 'Depends on the letters in the name'
