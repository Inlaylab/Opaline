<script lang="ts">
  import type { Props } from '@inlaylab/opaline-contract'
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
  import Avatar from '../src/lib/Avatar.svelte'

  let { initial }: { initial: Props } = $props()
  // The test replaces these props after mount to check updates.
  // svelte-ignore state_referenced_locally
  export const state = $state({ props: initial })
  const view = $derived.by(() => {
    const { look = 'morph', ...rest } = state.props
    return { look: { morph, gradient, aura, clay, initials, plush, pip, critters, cosmos, folk, doodle, moji, inkwell, isometric, contour, faces, automata, beasties, glass }[look], ...rest }
  })
</script>

<Avatar {...view} />
