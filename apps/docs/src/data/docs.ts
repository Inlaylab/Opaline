/** Docs pages by sidebar group, as [path under /docs/, label]. The sidebar, search, breadcrumbs, sitemap and llms.txt read these. */
export const START: [string, string][] = [
  ['', 'Introduction'],
  ['quick-start', 'Quick start'],
  ['ai', 'Use with AI tools'],
]
export const UNDERSTAND: [string, string][] = [
  ['how-many-avatars', 'How many avatars?'],
  ['stability', 'Same seed, same avatar'],
]
export const LOOK_UP: [string, string][] = [['reference', 'Options and features']]
export const DOC_PAGES = [...START, ...UNDERSTAND, ...LOOK_UP]
/** What each page holds, for llms.txt. */
export const SUMMARY: Record<string, string> = {
  '': 'what Opaline is, what you get, and when to use something else',
  'quick-start': 'install and first avatar in every framework',
  ai: 'a prompt to paste, a skill file, and the docs as plain text',
  'how-many-avatars': 'a measured variety figure for every style, and how it was measured',
  stability: 'why the same seed gives the same avatar, which seed to use, what changes an avatar',
  reference:
    'shared options, photos, initials, groups, PNG and JPEG export, theming, server rendering',
}
/** Framework ids match the guide files in docs/guides. */
export const FRAMEWORK_PAGES: [string, string][] = [
  ['react', 'React and Next.js'],
  ['vue', 'Vue and Nuxt'],
  ['svelte', 'Svelte and SvelteKit'],
  ['angular', 'Angular'],
  ['web-components', 'Web Components'],
]
/** Guides that are not about a framework, listed in the sidebar under Understand. */
export const OTHER_GUIDES: [string, string][] = [['migrating-to-3', 'Migrate to 3.0']]
/** The sections of the reference page. */
export const REFERENCE: [string, string][] = [
  ['options', 'Options'],
  ['photos', 'Photos and names'],
  ['initials', 'Initials and shapes'],
  ['groups', 'Avatar groups'],
  ['png', 'PNG and JPEG export'],
  ['theming', 'Theming'],
  ['ssr', 'Server rendering'],
]
export const COFFEE = 'https://buymeacoffee.com/bhavikbhensajaliya'
/** Code colours for Astro's <Code>, the same pair the guides use (astro.config.mjs). */
export const SHIKI = {
  themes: { light: 'github-light-high-contrast', dark: 'github-dark-default' },
  defaultColor: false,
} as const
