import { createAvatar, escapeXml, statusLabel, type Style } from '@inlaylab/opaline'
import { aura } from '@inlaylab/opaline/aura'
import { clay } from '@inlaylab/opaline/clay'
import { cosmos } from '@inlaylab/opaline/cosmos'
import { critters } from '@inlaylab/opaline/critters'
import { doodle } from '@inlaylab/opaline/doodle'
import { folk } from '@inlaylab/opaline/folk'
import { gradient } from '@inlaylab/opaline/gradient'
import { initials } from '@inlaylab/opaline/initials'
import { morph } from '@inlaylab/opaline/morph'
import { pip } from '@inlaylab/opaline/pip'
import { plush } from '@inlaylab/opaline/plush'
import { moji } from '@inlaylab/opaline/moji'
import { inkwell } from '@inlaylab/opaline/inkwell'
import { isometric } from '@inlaylab/opaline/isometric'
import { contour } from '@inlaylab/opaline/contour'
import { faces } from '@inlaylab/opaline/faces'
import { automata } from '@inlaylab/opaline/automata'
import { beasties } from '@inlaylab/opaline/beasties'
import { glass } from '@inlaylab/opaline/glass'

export { OpalineAvatarGroup } from './group.ts'

const LOOKS: Record<string, Style<any>> = {
  morph,
  gradient,
  aura,
  clay,
  initials,
  plush,
  pip,
  critters,
  cosmos,
  folk,
  doodle,
  moji,
  inkwell,
  isometric,
  contour,
  faces,
  automata,
  beasties,
  glass,
}
const ATTRS = [
  'seed',
  'look',
  'size',
  'src',
  'alt',
  'palette',
  'family',
  'face',
  'mood',
  'expression',
  'backdrop',
  'shape',
  'finish',
  'material',
  'body',
  'ears',
  'text',
  'accessory',
  'form',
  'animal',
  'coat',
  'object',
  'tone',
  'scheme',
  'hair',
  'outfit',
  'glasses',
  'mouth',
  'prop',
  'topper',
  'pattern',
  'terrain',
  'eyes',
  'brows',
  'moustache',
  'extra',
  'head',
  'antenna',
  'state',
  'top',
  'limbs',
  'status',
] as const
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
    const tone = get('tone')?.trim()
    const svg = createAvatar(
      Object.hasOwn(LOOKS, get('look') ?? '') ? LOOKS[get('look')!]! : morph,
      {
        seed: get('seed'),
        size,
        instance: this.#instance,
        palette: get('palette'),
        family: get('family'),
        face: get('face') === 'false' ? false : get('face') === 'true' ? true : undefined,
        mood: get('mood'),
        expression: get('expression'),
        backdrop: get('backdrop'),
        shape: get('shape'),
        finish: get('finish'),
        material: get('material'),
        body: get('body'),
        ears: get('ears'),
        text: get('text'),
        accessory: get('accessory'),
        form: get('form'),
        animal: get('animal'),
        coat: get('coat'),
        object: get('object'),
        // Cosmos takes a theme number, Automata `friendly` or `pro`; '' lets the seed pick.
        tone: tone ? (Number.isFinite(Number(tone)) ? Number(tone) : tone) : undefined,
        scheme: get('scheme'),
        hair: get('hair'),
        outfit: get('outfit'),
        glasses: get('glasses'),
        mouth: get('mouth'),
        prop: get('prop'),
        topper: get('topper'),
        pattern: get('pattern'),
        terrain: get('terrain'),
        eyes: get('eyes'),
        brows: get('brows'),
        moustache: get('moustache'),
        extra: get('extra'),
        head: get('head'),
        antenna: get('antenna'),
        state: get('state'),
        top: get('top'),
        limbs: get('limbs'),
        status: get('status'),
      } as never,
    ).svg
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
