import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  afterNextRender,
  computed,
  effect,
  inject,
  input,
  numberAttribute,
  signal,
  untracked,
  viewChild,
} from '@angular/core'
import { DomSanitizer, type SafeHtml } from '@angular/platform-browser'
import {
  createAvatar,
  statusLabel,
  type Accessory,
  type LookOptions,
  type Family,
  type PaletteName,
  type Style,
} from '@inlaylab/opaline'
import { OpalineIds } from './ids'

type ImageState = 'loading' | 'loaded' | 'error'

/** Cosmos takes a theme number, Automata `friendly` or `pro`: numbers become numbers, words stay. */
export const toneAttribute = (v: unknown): LookOptions['tone'] =>
  v == null || v === ''
    ? undefined
    : typeof v === 'string' && !Number.isFinite(Number(v))
      ? (v as LookOptions['tone'])
      : numberAttribute(v)

/** `<op-avatar seed="ada@inlay.dev" [look]="morph" />`: a seeded avatar with an optional photo. */
@Component({
  selector: 'op-avatar',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    'data-opaline': '',
    style: 'display:inline-block;position:relative',
    '[style.width.px]': 'size()',
    '[style.height.px]': 'size()',
    '[attr.role]': 'alt() ? "img" : null',
    '[attr.aria-label]': 'label()',
    '[attr.aria-hidden]': 'alt() ? null : "true"',
    // Static template attributes (`seed="ada@inlay.dev"`) stay on the host; the seed is often an
    // email. Clear them so the root carries only the markup contract, on the server too.
    '[attr.seed]': 'null',
    '[attr.look]': 'null',
    '[attr.size]': 'null',
    '[attr.src]': 'null',
    '[attr.alt]': 'null',
    '[attr.palette]': 'null',
    '[attr.family]': 'null',
    '[attr.face]': 'null',
    '[attr.mood]': 'null',
    '[attr.expression]': 'null',
    '[attr.backdrop]': 'null',
    '[attr.shape]': 'null',
    '[attr.text]': 'null',
    '[attr.finish]': 'null',
    '[attr.material]': 'null',
    '[attr.body]': 'null',
    '[attr.ears]': 'null',
    '[attr.accessory]': 'null',
    '[attr.form]': 'null',
    '[attr.animal]': 'null',
    '[attr.coat]': 'null',
    '[attr.object]': 'null',
    '[attr.tone]': 'null',
    '[attr.scheme]': 'null',
    '[attr.hair]': 'null',
    '[attr.outfit]': 'null',
    '[attr.glasses]': 'null',
    '[attr.mouth]': 'null',
    '[attr.prop]': 'null',
    '[attr.topper]': 'null',
    '[attr.pattern]': 'null',
    '[attr.terrain]': 'null',
    '[attr.eyes]': 'null',
    '[attr.brows]': 'null',
    '[attr.moustache]': 'null',
    '[attr.extra]': 'null',
    '[attr.head]': 'null',
    '[attr.antenna]': 'null',
    '[attr.state]': 'null',
    '[attr.top]': 'null',
    '[attr.limbs]': 'null',
    '[attr.variant]': 'null',
    '[attr.beard]': 'null',
    '[attr.texture]': 'null',
    '[attr.weight]': 'null',
    '[attr.jewel]': 'null',
    '[attr.haircolor]': 'null',
    '[attr.skin]': 'null',
    '[attr.count]': 'null',
    '[attr.hero]': 'null',
    '[attr.rank]': 'null',
    '[attr.site]': 'null',
    '[attr.motif]': 'null',
    '[attr.subject]': 'null',
    '[attr.mark]': 'null',
    '[attr.value]': 'null',
    '[attr.scale]': 'null',
    '[attr.species]': 'null',
    '[attr.fur]': 'null',
    '[attr.wear]': 'null',
    '[attr.plumage]': 'null',
    '[attr.crest]': 'null',
    '[attr.setting]': 'null',
    '[attr.knit]': 'null',
    '[attr.glaze]': 'null',
    '[attr.drink]': 'null',
    '[attr.art]': 'null',
    '[attr.vinyl]': 'null',
    '[attr.view]': 'null',
    '[attr.plant]': 'null',
    '[attr.paint]': 'null',
    '[attr.ride]': 'null',
    '[attr.card]': 'null',
    '[attr.hind]': 'null',
    '[attr.wing]': 'null',
    '[attr.insect]': 'null',
    '[attr.creature]': 'null',
    '[attr.markings]': 'null',
    '[attr.kind]': 'null',
    '[attr.motion]': 'null',
    '[attr.color]': 'null',
    '[attr.print]': 'null',
    '[attr.pot]': 'null',
    '[attr.nose]': 'null',
    '[attr.move]': 'null',
    '[attr.status]': 'null',
  },
  template: `<span style="display:contents" [innerHTML]="svg()"></span>
    @if (src() && image() !== 'error') {
      <img
        #img
        [src]="src()"
        alt=""
        style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;border-radius:inherit"
        [hidden]="image() !== 'loaded'"
        (load)="image.set('loaded')"
        (error)="image.set('error')"
      />
    }`,
})
export class OpalineAvatar {
  private readonly sanitizer = inject(DomSanitizer)
  // Unique per instance, so the same avatar twice on a page never shares gradient IDs.
  private readonly instance = inject(OpalineIds).next()
  private readonly img = viewChild<ElementRef<HTMLImageElement>>('img')

  readonly seed = input<string | number | null | undefined>()
  readonly look = input.required<Style<any>>()
  readonly size = input(64)
  readonly src = input<string>()
  readonly alt = input<string>()
  readonly palette = input<PaletteName>()
  readonly family = input<Family>()
  readonly face = input<LookOptions['face']>()
  readonly mood = input<LookOptions['mood']>()
  readonly expression = input<LookOptions['expression']>()
  readonly backdrop = input<LookOptions['backdrop']>()
  /** Tile outline; Folk, Doodle, Moji, Inkwell and Isometric also take `none`. */
  readonly shape = input<LookOptions['shape']>()
  readonly finish = input<LookOptions['finish']>()
  /** Plush only: `gummy` (default), `flat` or `soft`. Plush ignores `finish`. */
  readonly material = input<LookOptions['material']>()
  readonly body = input<LookOptions['body']>()
  readonly ears = input<LookOptions['ears']>()
  /** Initials and Glass: letters, or a team name, to show instead of the seed's. */
  readonly text = input<string>()
  /** Plush only: something the critter wears. */
  readonly accessory = input<Accessory>()
  /** Pip and Gradient: the body outline. */
  readonly form = input<LookOptions['form']>()
  /** Critters only. */
  readonly animal = input<LookOptions['animal']>()
  readonly coat = input<LookOptions['coat']>()
  /** Cosmos only: the object and its colour theme. */
  readonly object = input<LookOptions['object']>()
  readonly tone = input(undefined, {
    transform: toneAttribute,
  })
  /** Folk and Doodle: the colour look. */
  readonly scheme = input<LookOptions['scheme']>()
  /** Moji and Inkwell. */
  readonly hair = input<LookOptions['hair']>()
  /** Moji only. */
  readonly outfit = input<LookOptions['outfit']>()
  /** Inkwell only. */
  readonly glasses = input<LookOptions['glasses']>()
  readonly mouth = input<LookOptions['mouth']>()
  /** Inkwell and Isometric. */
  readonly prop = input<LookOptions['prop']>()
  /** Isometric only. */
  readonly topper = input<LookOptions['topper']>()
  readonly pattern = input<LookOptions['pattern']>()
  /** Contour only. */
  readonly terrain = input<LookOptions['terrain']>()
  /** Faces, Automata and Beasties. */
  readonly eyes = input<LookOptions['eyes']>()
  /** Faces only. */
  readonly brows = input<LookOptions['brows']>()
  readonly moustache = input<LookOptions['moustache']>()
  readonly extra = input<LookOptions['extra']>()
  /** Automata only. */
  readonly head = input<LookOptions['head']>()
  readonly antenna = input<LookOptions['antenna']>()
  /** Automata only: what the agent is doing. */
  readonly state = input<LookOptions['state']>()
  /** Beasties only. */
  readonly top = input<LookOptions['top']>()
  readonly limbs = input<LookOptions['limbs']>()
  // 2.0
  readonly variant = input<LookOptions['variant']>()
  readonly beard = input<LookOptions['beard']>()
  readonly texture = input<LookOptions['texture']>()
  readonly weight = input<LookOptions['weight']>()
  readonly jewel = input<LookOptions['jewel']>()
  readonly haircolor = input<LookOptions['haircolor']>()
  readonly skin = input<LookOptions['skin']>()
  readonly count = input<LookOptions['count']>()
  readonly hero = input<LookOptions['hero']>()
  readonly rank = input<LookOptions['rank']>()
  readonly site = input<LookOptions['site']>()
  readonly motif = input<LookOptions['motif']>()
  readonly subject = input<LookOptions['subject']>()
  readonly mark = input<LookOptions['mark']>()
  readonly value = input<LookOptions['value']>()
  readonly scale = input<LookOptions['scale']>()
  readonly species = input<LookOptions['species']>()
  readonly fur = input<LookOptions['fur']>()
  readonly wear = input<LookOptions['wear']>()
  readonly plumage = input<LookOptions['plumage']>()
  readonly crest = input<LookOptions['crest']>()
  readonly setting = input<LookOptions['setting']>()
  readonly knit = input<LookOptions['knit']>()
  readonly glaze = input<LookOptions['glaze']>()
  readonly drink = input<LookOptions['drink']>()
  readonly art = input<LookOptions['art']>()
  readonly vinyl = input<LookOptions['vinyl']>()
  readonly view = input<LookOptions['view']>()
  readonly plant = input<LookOptions['plant']>()
  readonly paint = input<LookOptions['paint']>()
  readonly ride = input<LookOptions['ride']>()
  readonly card = input<LookOptions['card']>()
  readonly hind = input<LookOptions['hind']>()
  readonly wing = input<LookOptions['wing']>()
  readonly insect = input<LookOptions['insect']>()
  readonly creature = input<LookOptions['creature']>()
  readonly markings = input<LookOptions['markings']>()
  readonly kind = input<LookOptions['kind']>()
  readonly motion = input<LookOptions['motion']>()
  readonly color = input<LookOptions['color']>()
  readonly print = input<LookOptions['print']>()
  readonly pot = input<LookOptions['pot']>()
  readonly nose = input<LookOptions['nose']>()
  readonly move = input<LookOptions['move']>()
  /** A presence badge; with `alt` it is read out too, e.g. `Ada (away)`. */
  readonly status = input<LookOptions['status']>()

  protected readonly label = computed(() => {
    const alt = this.alt()
    return alt ? statusLabel(alt, this.status()) : null
  })

  protected readonly image = signal<ImageState>('loading')

  protected readonly svg = computed<SafeHtml>(() => {
    const svg = createAvatar(this.look(), {
      seed: this.seed(),
      size: this.size(),
      instance: this.instance,
      palette: this.palette(),
      family: this.family(),
      face: this.face(),
      mood: this.mood(),
      expression: this.expression(),
      backdrop: this.backdrop(),
      shape: this.shape(),
      finish: this.finish(),
      material: this.material(),
      body: this.body(),
      ears: this.ears(),
      text: this.text(),
      accessory: this.accessory(),
      form: this.form(),
      animal: this.animal(),
      coat: this.coat(),
      object: this.object(),
      tone: this.tone(),
      scheme: this.scheme(),
      hair: this.hair(),
      outfit: this.outfit(),
      glasses: this.glasses(),
      mouth: this.mouth(),
      prop: this.prop(),
      topper: this.topper(),
      pattern: this.pattern(),
      terrain: this.terrain(),
      eyes: this.eyes(),
      brows: this.brows(),
      moustache: this.moustache(),
      extra: this.extra(),
      head: this.head(),
      antenna: this.antenna(),
      state: this.state(),
      top: this.top(),
      limbs: this.limbs(),
      variant: this.variant(),
      beard: this.beard(),
      texture: this.texture(),
      weight: this.weight(),
      jewel: this.jewel(),
      haircolor: this.haircolor(),
      skin: this.skin(),
      count: this.count(),
      hero: this.hero(),
      rank: this.rank(),
      site: this.site(),
      motif: this.motif(),
      subject: this.subject(),
      mark: this.mark(),
      value: this.value(),
      scale: this.scale(),
      species: this.species(),
      fur: this.fur(),
      wear: this.wear(),
      plumage: this.plumage(),
      crest: this.crest(),
      setting: this.setting(),
      knit: this.knit(),
      glaze: this.glaze(),
      drink: this.drink(),
      art: this.art(),
      vinyl: this.vinyl(),
      view: this.view(),
      plant: this.plant(),
      paint: this.paint(),
      ride: this.ride(),
      card: this.card(),
      hind: this.hind(),
      wing: this.wing(),
      insect: this.insect(),
      creature: this.creature(),
      markings: this.markings(),
      kind: this.kind(),
      motion: this.motion(),
      color: this.color(),
      print: this.print(),
      pot: this.pot(),
      nose: this.nose(),
      move: this.move(),
      status: this.status(),
    } as never).svg
    // Safe: the core escapes every input that reaches the SVG, and the default sanitizer strips SVG.
    return this.sanitizer.bypassSecurityTrustHtml(svg)
  })

  constructor() {
    // A new src is a new image: hide it until it loads.
    effect(() => {
      this.src()
      untracked(() => this.image.set('loading'))
    })
    // With SSR the image can finish before hydration, so its load event is missed. Read it once.
    afterNextRender(() => {
      const img = this.img()?.nativeElement
      if (img?.complete) this.image.set(img.naturalWidth > 0 ? 'loaded' : 'error')
    })
  }
}
