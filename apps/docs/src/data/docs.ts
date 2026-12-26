/** Docs pages, in sidebar order. Framework ids match the guide files in docs/guides. */
export const FRAMEWORK_PAGES: [string, string][] = [
  ['react', 'React and Next.js'],
  ['vue', 'Vue and Nuxt'],
  ['svelte', 'Svelte and SvelteKit'],
  ['angular', 'Angular'],
  ['web-components', 'Web Components'],
]
export const REFERENCE: [string, string][] = [
  ['quick-start', 'Quick start'],
  ['styles', 'Styles'],
  ['options', 'Options'],
  ['photos', 'Photos and names'],
  ['initials', 'Initials and shapes'],
  ['groups', 'Avatar groups'],
  ['png', 'PNG and JPEG export'],
  ['theming', 'Theming'],
  ['ssr', 'Server rendering'],
  ['stability', 'Same seed, same avatar'],
]
/** Code colours for Astro's <Code>, the same pair the guides use (astro.config.mjs). */
export const SHIKI = {
  themes: { light: 'github-light-high-contrast', dark: 'github-dark-default' },
  defaultColor: false,
} as const
