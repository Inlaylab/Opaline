import { ChangeDetectionStrategy, Component, computed, input, numberAttribute } from '@angular/core'
import { avatarGroup, type GroupMember, type LookOptions, type Style } from '@inlaylab/opaline'
import { OpalineAvatar, toneAttribute } from './avatar'

/**
 * `<op-avatar-group [members]="people" [look]="clay" [max]="3" />`: overlapping avatars with a
 * `+N` chip for everyone past `max`.
 */
@Component({
  selector: 'op-avatar-group',
  imports: [OpalineAvatar],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    'data-opaline-group': '',
    role: 'group',
    '[style]': 'g().css.root',
    '[attr.aria-label]': 'alt() || null',
    // Like <op-avatar>: static template attributes do not stay on the host.
    '[attr.alt]': 'null',
    '[attr.look]': 'null',
    '[attr.max]': 'null',
    '[attr.size]': 'null',
    '[attr.palette]': 'null',
    '[attr.shape]': 'null',
    '[attr.finish]': 'null',
    '[attr.family]': 'null',
    '[attr.face]': 'null',
    '[attr.mood]': 'null',
    '[attr.expression]': 'null',
    '[attr.backdrop]': 'null',
    '[attr.material]': 'null',
    '[attr.body]': 'null',
    '[attr.ears]': 'null',
    '[attr.text]': 'null',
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
  },
  template: `@for (m of g().shown; track $index) {
      <span data-opaline-member [style]="$index ? g().css.member : g().css.first">
        <op-avatar
          [seed]="m.seed"
          [src]="m.src"
          [alt]="m.alt"
          [status]="m.status"
          [look]="look()"
          [size]="size()"
          [palette]="palette()"
          [shape]="shape()"
          [finish]="finish()"
          [family]="family()"
          [face]="face()"
          [mood]="mood()"
          [expression]="expression()"
          [backdrop]="backdrop()"
          [material]="material()"
          [body]="body()"
          [ears]="ears()"
          [text]="text()"
          [accessory]="accessory()"
          [form]="form()"
          [animal]="animal()"
          [coat]="coat()"
          [object]="object()"
          [tone]="tone()"
          [scheme]="scheme()"
          [hair]="hair()"
          [outfit]="outfit()"
          [glasses]="glasses()"
          [mouth]="mouth()"
          [prop]="prop()"
          [topper]="topper()"
          [pattern]="pattern()"
          [terrain]="terrain()"
          [eyes]="eyes()"
          [brows]="brows()"
          [moustache]="moustache()"
          [extra]="extra()"
          [head]="head()"
          [antenna]="antenna()"
          [state]="state()"
          [top]="top()"
          [limbs]="limbs()"
        />
      </span>
    }
    @if (g().rest) {
      <span
        data-opaline-more
        role="img"
        [attr.aria-label]="g().rest + ' more'"
        [style]="g().css.more"
        >+{{ g().rest }}</span
      >
    }`,
})
export class OpalineAvatarGroup {
  /** Seeds, or `{ seed, src, alt }` for a photo and an accessible name. */
  readonly members = input.required<readonly GroupMember[]>()
  readonly look = input.required<Style<any>>()
  /** Show at most this many avatars, then a `+N` chip. Shows everyone when unset. */
  readonly max = input(undefined, {
    transform: (v: unknown) => (v == null || v === '' ? undefined : numberAttribute(v)),
  })
  /** Pixel size of each avatar. Takes a number or a static attribute such as `size="32"`. */
  readonly size = input(40, { transform: numberAttribute })
  /** Accessible name for the whole group, e.g. "Project members". */
  readonly alt = input<string>()
  // Style options reach every member; a style ignores what it does not use.
  readonly palette = input<LookOptions['palette']>()
  readonly shape = input<LookOptions['shape']>()
  readonly finish = input<LookOptions['finish']>()
  readonly family = input<LookOptions['family']>()
  readonly face = input<LookOptions['face']>()
  readonly mood = input<LookOptions['mood']>()
  readonly expression = input<LookOptions['expression']>()
  readonly backdrop = input<LookOptions['backdrop']>()
  readonly material = input<LookOptions['material']>()
  readonly body = input<LookOptions['body']>()
  readonly ears = input<LookOptions['ears']>()
  readonly text = input<LookOptions['text']>()
  readonly accessory = input<LookOptions['accessory']>()
  readonly form = input<LookOptions['form']>()
  readonly animal = input<LookOptions['animal']>()
  readonly coat = input<LookOptions['coat']>()
  readonly object = input<LookOptions['object']>()
  readonly tone = input<LookOptions['tone'], unknown>(undefined, {
    transform: toneAttribute,
  })
  readonly scheme = input<LookOptions['scheme']>()
  readonly hair = input<LookOptions['hair']>()
  readonly outfit = input<LookOptions['outfit']>()
  readonly glasses = input<LookOptions['glasses']>()
  readonly mouth = input<LookOptions['mouth']>()
  readonly prop = input<LookOptions['prop']>()
  readonly topper = input<LookOptions['topper']>()
  readonly pattern = input<LookOptions['pattern']>()
  readonly terrain = input<LookOptions['terrain']>()
  readonly eyes = input<LookOptions['eyes']>()
  readonly brows = input<LookOptions['brows']>()
  readonly moustache = input<LookOptions['moustache']>()
  readonly extra = input<LookOptions['extra']>()
  readonly head = input<LookOptions['head']>()
  readonly antenna = input<LookOptions['antenna']>()
  readonly state = input<LookOptions['state']>()
  readonly top = input<LookOptions['top']>()
  readonly limbs = input<LookOptions['limbs']>()

  protected readonly g = computed(() =>
    avatarGroup(this.members(), { max: this.max(), size: this.size(), shape: this.shape() }),
  )
}
