import { playwright } from '@vitest/browser-playwright'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    projects: [
      {
        test: {
          name: 'node',
          include: ['test/**/*.test.ts'],
          // Timing runs alone (`test:perf`), never beside the parallel suites it would measure.
          exclude: ['test/perf.test.ts', 'test/png.test.ts'],
          // Many tests draw hundreds of seeds; 5 s is too tight beside the browser project.
          testTimeout: 20_000,
        },
      },
      {
        test: {
          name: 'browser',
          include: ['test/golden.test.ts', 'test/golden-styles.test.ts', 'test/png.test.ts'],
          // WebKit on Windows can stall for 20 s. A golden compares exact bytes, so a retry never hides a wrong one.
          retry: 1,
          browser: {
            enabled: true,
            provider: playwright(),
            headless: true,
            // CI covers all three engines; Firefox will not launch on some Windows dev machines.
            instances: (process.env.GITHUB_ACTIONS
              ? (['chromium', 'firefox', 'webkit'] as const)
              : (['chromium', 'webkit'] as const)
            ).map((browser) => ({ browser })),
          },
        },
      },
    ],
  },
})
