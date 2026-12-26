export type Attrs = Record<string, string | number | undefined>

/** Up to 2 decimals, no trailing zeros, never `-0` or exponent form, so output is stable and small. */
export function num(n: number): string {
  const i = Math.round(n * 100)
  const a = Math.abs(i)
  // Built from whole hundredths: this runs thousands of times per avatar, and toFixed is slow.
  if (a < 1e9) {
    const f = a % 100
    return (
      (i < 0 ? '-' : '') + (a - f) / 100 + (f ? (f < 10 ? '.0' : '.') + (f % 10 ? f : f / 10) : '')
    )
  }
  return a >= 1e23 ? BigInt(i / 100).toString() : '' + i / 100
}

const ENTITIES: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
}

export function escapeXml(s: string): string {
  // One pass: entities for markup characters; control characters other than tab, LF and CR
  // are invalid in XML 1.0, so they are dropped.
  return s.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F&<>"']/g, (c) => ENTITIES[c] ?? '')
}

export function el(tag: string, attrs: Attrs = {}, children?: string): string {
  let out = '<' + tag
  for (const key in attrs) {
    const v = attrs[key]
    if (v !== undefined) out += ` ${key}="${typeof v === 'number' ? num(v) : escapeXml(v)}"`
  }
  return children === undefined ? out + '/>' : `${out}>${children}</${tag}>`
}
