<script lang="ts">
  import type { GroupProps } from '@inlaylab/opaline-contract'
  import { STYLES } from '@inlaylab/opaline/all'
  import AvatarGroup from '../src/lib/AvatarGroup.svelte'

  let { look = 'morph', ...rest }: GroupProps = $props()
</script>

<AvatarGroup look={STYLES[look]} {...rest} />
