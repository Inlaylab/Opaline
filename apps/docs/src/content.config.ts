import { readdir, readFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { defineCollection } from 'astro:content'

/**
 * The framework guides, one page each under /docs/<framework>/. They are written for GitHub, with
 * <img> tags pointing at repo screenshots; the site shows live avatars instead, so those lines go.
 */
const guides = defineCollection({
  loader: {
    name: 'guides',
    async load({ store, renderMarkdown, generateDigest }) {
      const dir = resolve(process.cwd(), '../../docs/guides')
      store.clear()
      for (const file of await readdir(dir)) {
        if (!file.endsWith('.md') || file === 'README.md') continue
        const body = (await readFile(resolve(dir, file), 'utf8')).replace(
          /^<img\b[^\n]*\n\n?/gm,
          '',
        )
        store.set({
          id: file.replace(/\.md$/, ''),
          data: {},
          body,
          rendered: await renderMarkdown(body),
          digest: generateDigest(body),
        })
      }
    },
  },
})

export const collections = { guides }
