<script lang="ts">
  import type { GroupProps } from '@inlaylab/opaline-contract'
  import { aura } from '@inlaylab/opaline/aura'
  import { clay } from '@inlaylab/opaline/clay'
  import { cosmos } from '@inlaylab/opaline/cosmos'
  import { critters } from '@inlaylab/opaline/critters'
  import { doodle } from '@inlaylab/opaline/doodle'
  import { moji } from '@inlaylab/opaline/moji'
  import { inkwell } from '@inlaylab/opaline/inkwell'
  import { isometric } from '@inlaylab/opaline/isometric'
  import { contour } from '@inlaylab/opaline/contour'
  import { faces } from '@inlaylab/opaline/faces'
  import { automata } from '@inlaylab/opaline/automata'
  import { beasties } from '@inlaylab/opaline/beasties'
  import { glass } from '@inlaylab/opaline/glass'
  import { folk } from '@inlaylab/opaline/folk'
  import { gradient } from '@inlaylab/opaline/gradient'
  import { initials } from '@inlaylab/opaline/initials'
  import { pip } from '@inlaylab/opaline/pip'
  import { plush } from '@inlaylab/opaline/plush'
  import { morph } from '@inlaylab/opaline/morph'
  import AvatarGroup from '../src/lib/AvatarGroup.svelte'

  let { look = 'morph', ...rest }: GroupProps = $props()
</script>

<AvatarGroup look={{ morph, gradient, aura, clay, initials, plush, pip, critters, cosmos, folk, doodle, moji, inkwell, isometric, contour, faces, automata, beasties, glass }[look]} {...rest} />
