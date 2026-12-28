import { readFileSync } from 'node:fs'
import { posix, resolve } from 'node:path'
import type { APIRoute } from 'astro'
import { getCollection } from 'astro:content'
import { STYLES } from '@inlaylab/opaline/all'
import { CATALOG, GROUPS } from '../data/catalog'
import { BY_NAME, VARIETY } from '../data/variety'

/**
 * The whole manual as one Markdown text for language models: the README from Install on, every
 * guide, then every style with the values its options take, read from the code.
 */
export const GET: APIRoute = async ({ site }) => {
  const at = (p: string) => new URL(import.meta.env.BASE_URL.replace(/\/?$/, '/') + p, site).href
  const REPO = 'https://github.com/Inlaylab/Opaline/blob/main/'

  /** Repo-relative links become site pages where one exists, else GitHub; GitHub-only HTML goes. */
  const clean = (md: string, from: string, shift = 0) => {
    let code = false
    return md
      .split('\n')
      .flatMap((line) => {
        if (line.startsWith('```')) code = !code
        if (code || line.startsWith('```')) return [line]
        if (/^<\/?(details|img|p|picture)\b/.test(line)) return []
        if (line.startsWith('#')) return ['#'.repeat(shift) + line]
        return [line.replace(/^<summary><b>(.+)<\/b><\/summary>$/, '**$1**')]
      })
      .join('\n')
      .replace(/\]\((?!https?:|#|mailto:)([^)#\s]+)(#[^)]*)?\)/g, (_, path: string, hash = '') => {
        const file = posix.normalize(posix.join(posix.dirname(from), path))
        const style = file.match(/^docs\/styles\/([\w-]+)\.md$/)?.[1]
        const guide = file.match(/^docs\/guides\/([\w-]+)\.md$/)?.[1]
        if (style) return `](${at(`styles/${style}/`)})`
        if (guide && guide !== 'README') return `](${at(`docs/${guide}/`)}${hash})`
        return `](${REPO}${file}${hash})`
      })
      .replace(/\n{3,}/g, '\n\n')
      .trim()
  }

  const readme = readFileSync(resolve(process.cwd(), '../../README.md'), 'utf8')
  const guides = await getCollection('guides')
  const styles = GROUPS.flatMap(([g, group]) =>
    CATALOG.filter((s) => s.group === g).map((s) => {
      const options = Object.entries(STYLES[s.id as keyof typeof STYLES].options ?? {}) as [
        string,
        readonly unknown[],
      ][]
      return [
        `### ${s.name} (\`${s.id}\`)`,
        '',
        `${group}. ${s.hint}. ${s.blurb} Variety: ${VARIETY[s.id]?.text ?? BY_NAME.toLowerCase()}. Since ${s.since}. Page: ${at(`styles/${s.id}/`)}`,
        '',
        `\`import { ${s.id} } from '@inlaylab/opaline/${s.id}'\``,
        '',
        ...options.map(([k, v]) => `- \`${k}\`: ${v.map((x) => `\`${String(x)}\``).join(', ')}`),
      ].join('\n')
    }),
  )

  const text = [
    '# Opaline: full documentation',
    '',
    `> Seeded SVG avatars for React, Vue, Svelte, Angular and Web Components, in ${CATALOG.length} styles. The same seed gives the same avatar, byte for byte, on the server and in every browser. Zero dependencies, MIT for code and art. Site: ${at('')}`,
    '',
    clean(readme.slice(readme.indexOf('## Install')), 'README.md'),
    '',
    '# Guides',
    '',
    ...guides.map((g) => clean(g.body ?? '', `docs/guides/${g.id}.md`, 1) + '\n'),
    '',
    '# Every style and its options',
    '',
    'Each style takes `seed`, `size`, `status`, `title` and `alt`, plus the options listed under it. Set an option to fix that part; the seed fills in the rest. A value the style does not know falls back to the seeded one.',
    '',
    styles.join('\n\n'),
    '',
  ].join('\n')
  return new Response(text, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
}
