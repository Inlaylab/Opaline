import type { APIRoute } from 'astro'
import { getCollection } from 'astro:content'
import { CATALOG, GROUPS, INFO, SMALL } from '../data/catalog'
import { DOC_PAGES, SUMMARY } from '../data/docs'

/** llmstxt.org index: what Opaline is, then links an agent can follow, each with one line on what it holds. */
export const GET: APIRoute = async ({ site }) => {
  const at = (p: string) => new URL(import.meta.env.BASE_URL.replace(/\/?$/, '/') + p, site).href
  const guides = await getCollection('guides')
  const h1 = (body = '') => body.match(/^# (.+)$/m)?.[1] ?? ''
  const lede = (body = '') => body.split('\n').find((l) => l && !/^[#<|`]/.test(l)) ?? ''
  const text = [
    '# Opaline',
    '',
    `> Seeded SVG avatars for React, Vue, Svelte, Angular and Web Components, in ${CATALOG.length} styles. The same seed gives the same avatar, byte for byte, on the server and in every browser. Zero dependencies, MIT for code and art.`,
    '',
    'Install `@inlaylab/opaline` (core) or a wrapper: `@inlaylab/opaline-react`, `-vue`, `-svelte`, `-angular`, `-element`. Each style is its own import, `@inlaylab/opaline/<style>`, so apps ship only the styles they use. `createAvatar(style, { seed, ...options })` returns `{ svg }`; every style lists the values it takes in `style.options`.',
    '',
    '## Docs',
    '',
    ...DOC_PAGES.map(
      ([id, label]) => `- [${label}](${at(`docs/${id && `${id}/`}`)}): ${SUMMARY[id]}`,
    ),
    ...guides.map((g) => `- [${h1(g.body)}](${at(`docs/${g.id}/`)}): ${lede(g.body)}`),
    `- [Changelog](${at('changelog/')}): every release, newest first`,
    `- [Compare](${at('compare/')}): Opaline next to DiceBear and Boring Avatars`,
    `- [Skill](${at('SKILL.md')}): one file that teaches a coding agent to install and use Opaline`,
    '',
    '## Styles',
    '',
    `Best at small sizes, such as lists, comments and chat (still clear at 24px): ${SMALL.map((id) => INFO[id]!.name).join(', ')}.`,
    '',
    ...GROUPS.flatMap(([g, name]) => [
      `### ${name}`,
      '',
      ...CATALOG.filter((s) => s.group === g).map(
        (s) => `- [${s.name}](${at(`styles/${s.id}/`)}): ${s.hint}. ${s.blurb}`,
      ),
      '',
    ]),
    '## Optional',
    '',
    `- [Full docs as one text file](${at('llms-full.txt')}): README, every guide and every style with its options`,
    `- [Playground](${at('playground/')}): design an avatar and copy the code for any framework`,
    `- [Examples](${at('examples/')}): avatars in comment threads, team lists, chat and profile cards`,
    '- [Source on GitHub](https://github.com/Inlaylab/Opaline): code, issues and the README',
    '- [npm](https://www.npmjs.com/package/@inlaylab/opaline): the core package',
    '',
  ].join('\n')
  return new Response(text, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
}
