/** Rounded down (`over`) when too few drawings matched to estimate from. */
export type Figure = { about: number } | { over: number }

/** One-sided 95% Poisson upper bounds on the expected matches, by matches seen. */
const UPPER = [3.0, 4.75, 6.3, 7.76, 9.16, 10.52, 11.85, 13.15, 14.44, 15.71]

/** The SVG without its id scope, which differs for every seed even when the drawing does not. */
export function bareSvg(svg: string): string {
  const scope = svg.match(/ id="(a[0-9a-z]{7}-)/)?.[1]
  return scope ? svg.replaceAll(scope, '') : svg
}

/**
 * How many equally likely avatars would repeat as often as a style did, from the matching pairs
 * among `n` drawings.
 */
export function figure(n: number, pairs: number): Figure {
  const all = (n * (n - 1)) / 2
  if (pairs >= UPPER.length)
    return { about: Number((all / pairs).toPrecision(pairs >= 100 ? 2 : 1)) }
  const floor = all / UPPER[pairs]!
  const unit = 10 ** Math.floor(Math.log10(floor))
  return { over: Math.floor(floor / unit) * unit }
}
