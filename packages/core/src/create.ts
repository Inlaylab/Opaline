import { createIds } from './ids.ts'
import { createRng, hash, type Rng } from './prng.ts'
import type { PaletteName } from './parts/palette.ts'
import { badge, statusLabel, type Status } from './parts/status.ts'
import { recolor } from './recolor.ts'
import { normalizeSeed } from './seed.ts'
import { el, escapeXml } from './svg.ts'

export type BaseOptions = {
  seed: string | number | null | undefined
  size?: number
  title?: string
  /** Per-instance ID suffix from a wrapper, so the same avatar can appear twice on a page. */
  instance?: string
  /** A presence badge in the bottom-right corner. Not drawn below 20px. */
  status?: Status
}
export type RenderContext = { rng: Rng; id: (name: string) => string; seed: string }
export type Rendered = {
  defs?: string
  body: string
  picks: Record<string, unknown>
  /** Skin and natural hair colours: colour presets leave them as drawn, except `gray` and `duo`. */
  keep?: readonly string[]
}
export type Style<O extends object = {}> = {
  name: string
  /** Option values that mean "unset": they are left out of the ID scope, so setting one changes nothing. */
  defaults?: Partial<O>
  /**
   * Every option a person can set and its values, for docs, playgrounds and tests. `palette` lists
   * the colour presets the style supports; any other preset draws the default.
   */
  options?: Readonly<Record<string, readonly (string | number | boolean)[]>>
  /** Presets the style draws itself (for these options). Every other supported preset is a pass over the drawing. */
  native?: readonly PaletteName[] | ((options: O) => readonly PaletteName[])
  render(ctx: RenderContext, options: O): Rendered
}
export type Avatar = {
  svg: string
  toJSON(): { style: string; seed: string } & Record<string, unknown>
  toString(): string
}

const stableStringify = (v: unknown): string =>
  v && typeof v === 'object'
    ? Array.isArray(v)
      ? `[${v.map(stableStringify).join(',')}]`
      : // Unset props from wrappers arrive as undefined; they must not change the IDs.
        `{${Object.keys(v)
          .filter((k) => (v as Record<string, unknown>)[k] !== undefined)
          .sort()
          .map((k) => `${JSON.stringify(k)}:${stableStringify((v as Record<string, unknown>)[k])}`)
          .join(',')}}`
    : String(JSON.stringify(v))

export function createAvatar<O extends object>(style: Style<O>, options: BaseOptions & O): Avatar {
  const { seed: rawSeed, size = 64, title: rawTitle, instance, status, ...rest } = options
  // The badge has no ids, so status stays out of the ID scope: the rest of the SVG is unchanged.
  const title = rawTitle ? statusLabel(rawTitle, status) : rawTitle
  if (!(Number.isFinite(size) && size > 0))
    throw new RangeError('size must be a positive finite number')
  const seed = normalizeSeed(rawSeed)
  const defaults = (style.defaults ?? {}) as Record<string, unknown>
  for (const k in defaults)
    if ((rest as Record<string, unknown>)[k] === defaults[k])
      delete (rest as Record<string, unknown>)[k]
  // Options are part of the ID scope, so the same seed with other options never shares defs.
  const id = createIds(
    hash(seed + '\u0000' + style.name + '\u0000' + stableStringify(rest)),
    instance,
  )
  let { defs = '', body, picks, keep } = style.render({ rng: createRng(seed), id, seed }, options)
  const preset = (rest as { palette?: unknown }).palette as PaletteName
  if (
    preset !== 'vivid' &&
    style.options?.palette?.includes(preset) &&
    !(typeof style.native === 'function' ? style.native(options) : style.native)?.includes(preset)
  ) {
    ;[defs, body] = recolor(
      defs + '\u0000' + body,
      preset,
      createRng(seed).fork('duo'),
      keep,
    ).split('\u0000') as [string, string]
    picks = { ...picks, palette: preset }
  }
  const label = title ? escapeXml(title) : undefined
  const svg = el(
    'svg',
    {
      xmlns: 'http://www.w3.org/2000/svg',
      viewBox: '0 0 100 100',
      width: size,
      height: size,
      role: label === undefined ? undefined : 'img',
      'aria-label': title || undefined,
      'aria-hidden': label === undefined ? 'true' : undefined,
    },
    (label === undefined ? '' : `<title>${label}</title>`) +
      (defs ? `<defs>${defs}</defs>` : '') +
      body +
      (size >= 20 ? badge(status) : ''),
  )
  return {
    svg,
    toJSON: () => ({ ...picks, style: style.name, seed }),
    toString: () => svg,
  }
}
