import { defineConfig } from 'astro/config'

// GitHub Pages serves the repo at /Opaline/.
export default defineConfig({
  site: 'https://inlaylab.github.io',
  base: '/Opaline',
  markdown: {
    // Both themes ship as CSS variables; site.css picks one by data-theme.
    shikiConfig: {
      themes: { light: 'github-light-default', dark: 'github-dark-default' },
      defaultColor: false,
    },
  },
})
