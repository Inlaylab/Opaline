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
          [variant]="variant()"
          [beard]="beard()"
          [texture]="texture()"
          [weight]="weight()"
          [jewel]="jewel()"
          [haircolor]="haircolor()"
          [skin]="skin()"
          [count]="count()"
          [hero]="hero()"
          [rank]="rank()"
          [site]="site()"
          [motif]="motif()"
          [subject]="subject()"
          [mark]="mark()"
          [value]="value()"
          [scale]="scale()"
          [species]="species()"
          [fur]="fur()"
          [wear]="wear()"
          [plumage]="plumage()"
          [crest]="crest()"
          [setting]="setting()"
          [knit]="knit()"
          [glaze]="glaze()"
          [drink]="drink()"
          [art]="art()"
          [vinyl]="vinyl()"
          [view]="view()"
          [plant]="plant()"
          [paint]="paint()"
          [ride]="ride()"
          [card]="card()"
          [hind]="hind()"
          [wing]="wing()"
          [insect]="insect()"
          [creature]="creature()"
          [markings]="markings()"
          [kind]="kind()"
          [motion]="motion()"
          [color]="color()"
          [print]="print()"
          [pot]="pot()"
          [nose]="nose()"
          [move]="move()"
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

  protected readonly g = computed(() =>
    avatarGroup(this.members(), { max: this.max(), size: this.size(), shape: this.shape() }),
  )
}
