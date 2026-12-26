/** `motion: 'idle'`, opt in: a slow blink and one small movement, as CSS inside the SVG. */
export type Motion = 'none' | 'idle'
export const MOTIONS: readonly Motion[] = ['none', 'idle']

// Transform and opacity only. Frames left out run from and back to the part as drawn.
const KEYS = {
  blink: '0%,94%,100%{transform:none}97%{transform:scaleY(.1)}',
  bob: '50%{transform:translateY(-1.2px)}',
  sway: '0%,100%{transform:rotate(-2deg)}50%{transform:rotate(2deg)}',
  nod: '50%{transform:rotate(4deg)}',
  scan: '0%,100%{transform:translateX(-1.6px)}50%{transform:translateX(1.6px)}',
  pulse: '50%{opacity:.35}',
}
/** A part's id name, its keyframes, the loop in seconds, and the point it turns about in its own box. */
export type Anim = readonly [part: string, key: keyof typeof KEYS, seconds: number, origin?: string]

/**
 * `g` wraps a part in a group the CSS can find; `css` is the `<style>` for the defs. With motion
 * off both leave the drawing exactly as it was. Every selector and keyframes name is an instance
 * id, so two avatars on a page never share one, and none of it runs under reduced motion.
 */
export function motion(asked: unknown, id: (name: string) => string) {
  const on = asked === 'idle'
  return {
    on,
    g: (part: string, svg: string): string => (on ? `<g id="${id(part)}">${svg}</g>` : svg),
    css: (anims: readonly Anim[]): string =>
      on
        ? `<style>@media (prefers-reduced-motion:no-preference){${anims
            .map(
              ([part, key, s, origin = 'center']) =>
                `@keyframes ${id(part)}{${KEYS[key]}}#${id(part)}{transform-box:fill-box;transform-origin:${origin};animation:${id(part)} ${s}s ease-in-out infinite}`,
            )
            .join('')}}</style>`
        : '',
  }
}
