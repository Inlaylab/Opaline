import { createAvatar, escapeXml, OPTION_NAMES, statusLabel, type Style } from '@inlaylab/opaline'

export { OpalineAvatarGroup } from './group.ts'

/** The styles `look` can name. Filled by `register`; the default entry registers every style. */
const LOOKS: Record<string, Style<any>> = {}

/**
 * Makes styles available to `<opaline-avatar look="...">`, by their names. The slim entry
 * (`@inlaylab/opaline-element/core`) registers nothing itself, so a bundle holds only the styles an
 * app passes here.
 */
export function register(...styles: Style<any>[]): void {
  for (const s of styles) LOOKS[s.name] = s
  // Avatars already on the page may name a style that just arrived.
  for (const el of document.querySelectorAll('opaline-avatar')) (el as OpalineAvatar).refresh()
}

const ATTRS = ['seed', 'look', 'size', 'src', 'alt', 'status', ...OPTION_NAMES] as const
const IMG_STYLE =
  'position:absolute;inset:0;width:100%;height:100%;object-fit:cover;border-radius:inherit'
let count = 0

/** `<opaline-avatar seed="ada@inlay.dev" look="morph">`: a seeded avatar with an optional photo. */
export class OpalineAvatar extends HTMLElement {
  static observedAttributes: readonly string[] = ATTRS
  // Unique per element, so the same avatar twice on a page never shares gradient IDs.
  readonly #instance = `e${++count}`

  #connected = false

  connectedCallback(): void {
    this.#connected = true
    this.#render()
  }

  disconnectedCallback(): void {
    this.#connected = false
  }

  /** Draws again, e.g. after `register` adds the style this element names. */
  refresh(): void {
    if (this.#connected) this.#render()
  }

  attributeChangedCallback(): void {
    // On upgrade every existing attribute fires first; connectedCallback renders once after them.
    if (this.#connected) this.#render()
  }

  #render(): void {
    const get = (name: string) => this.getAttribute(name) ?? undefined
    // An HTML attribute typo should not throw; fall back to the default size.
    const n = Number(get('size'))
    const size = Number.isFinite(n) && n > 0 ? n : 64
    const alt = get('alt')
    const src = get('src')
    const options: Record<string, unknown> = {}
    for (const name of OPTION_NAMES) {
      const v = get(name)
      if (v === undefined || v === '') continue
      // Booleans and numbers arrive as text: `face="false"`, Cosmos `tone="3"`.
      options[name] =
        v === 'true'
          ? true
          : v === 'false'
            ? false
            : name === 'tone' && Number.isFinite(Number(v))
              ? Number(v)
              : v
    }
    const look = get('look') ?? ''
    // An unknown look draws Morph, or (slim builds without it) the first registered style.
    const style = Object.hasOwn(LOOKS, look)
      ? LOOKS[look]
      : (LOOKS.morph ?? Object.values(LOOKS)[0])
    if (!style) {
      this.innerHTML = ''
      return
    }
    const svg = createAvatar(style, {
      ...options,
      seed: get('seed'),
      size,
      instance: this.#instance,
      status: get('status'),
    } as never).svg
    const a11y = alt
      ? `role="img" aria-label="${escapeXml(statusLabel(alt, get('status')))}"`
      : 'aria-hidden="true"'
    const img = src ? `<img src="${escapeXml(src)}" alt="" style="${IMG_STYLE}" hidden>` : ''
    this.innerHTML = `<span data-opaline="" style="display:inline-block;width:${size}px;height:${size}px;position:relative" ${a11y}>${svg}${img}</span>`
    const el = this.querySelector('img')
    if (!el) return
    el.onload = () => (el.hidden = false)
    el.onerror = () => el.remove()
    // A cached image may finish before the handlers attach.
    if (el.complete && el.naturalWidth > 0) el.hidden = false
  }
}

if (!customElements.get('opaline-avatar')) customElements.define('opaline-avatar', OpalineAvatar)

declare global {
  interface HTMLElementTagNameMap {
    'opaline-avatar': OpalineAvatar
  }
}
