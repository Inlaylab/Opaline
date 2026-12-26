import { defineConfig } from 'astro/config'

// GitHub Pages serves the site here; the custom domain is set in the repo's Pages settings.
export default defineConfig({
  site: 'https://opaline.inlaylab.dev',
  // Every page is a folder on Pages; one URL form keeps canonical, sitemap and links in step.
  trailingSlash: 'always',
  markdown: {
    // Both themes ship as CSS variables; site.css picks one by data-theme.
    shikiConfig: {
      themes: { light: 'github-light-high-contrast', dark: 'github-dark-default' },
      defaultColor: false,
    },
  },
})
