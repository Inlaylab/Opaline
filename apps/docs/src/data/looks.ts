/** Looks: a whole set of options in one click. Values a style does not take are simply ignored. */
export const LOOKS: [string, Record<string, string>][] = [
  ['Default', {}],
  ['Pastel tile', { palette: 'pastel', shape: 'squircle' }],
  ['Gloss', { finish: 'gloss', shape: 'circle' }],
  ['Gummy', { finish: 'gummy' }],
  ['Warm', { palette: 'warm', shape: 'square' }],
  ['Cool', { palette: 'cool', shape: 'squircle' }],
  ['Electric', { palette: 'electric', finish: 'gloss', shape: 'squircle' }],
  ['Mono', { palette: 'mono', shape: 'circle' }],
  ['Muted', { palette: 'muted', shape: 'square' }],
  ['Soft', { finish: 'soft', shape: 'circle' }],
  ['Online', { status: 'online', shape: 'circle' }],
  ['Pastel, busy', { palette: 'pastel', status: 'busy', shape: 'circle' }],
]
export const LOOK_FIELDS = ['palette', 'finish', 'shape', 'status']
