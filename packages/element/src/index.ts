import { STYLES } from '@inlaylab/opaline/all'
import { register } from './core.ts'

export { OpalineAvatar, OpalineAvatarGroup, register } from './core.ts'

// The default entry: every style, so a plain script tag works with any `look`. For a smaller bundle,
// import `@inlaylab/opaline-element/core` and `register` only the styles you use.
register(...Object.values(STYLES))
