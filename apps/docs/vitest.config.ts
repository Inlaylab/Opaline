import { defineConfig } from 'vitest/config'

export default defineConfig({
  // Each phone-width test loads its page four times; a full turbo run on one machine can pass 30 s.
  test: { include: ['e2e.test.ts'], testTimeout: 60_000, hookTimeout: 60_000 },
})
