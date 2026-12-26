import { delimiter, resolve } from 'node:path'
import { defineConfig } from '@playwright/test'

const PORT = 5297

export default defineConfig({
  testDir: 'playground/visual',
  outputDir: 'test-results',
  fullyParallel: true,
  workers: 4,
  reporter: [['list'], ['html', { open: 'never' }]],
  // Baselines are per platform: fonts are drawn differently on macOS and Linux.
  snapshotPathTemplate: '{testDir}/baselines/{platform}/{arg}{ext}',
  expect: {
    // Low enough to catch a small colour shift; the default of 0.2 ignores it.
    toHaveScreenshot: { threshold: 0.01, maxDiffPixels: 0, animations: 'disabled' },
  },
  use: {
    baseURL: `http://localhost:${PORT}`,
    viewport: { width: 1440, height: 900 },
    locale: 'en-US',
    timezoneId: 'UTC',
  },
  webServer: {
    command: `vite build --outDir ../test-results-site --emptyOutDir && vite preview --outDir ../test-results-site --port ${PORT} --strictPort`,
    cwd: 'playground',
    env: { PATH: `${resolve('playground/node_modules/.bin')}${delimiter}${process.env.PATH}` },
    url: `http://localhost:${PORT}`,
    // Always build the current source; a server left running could serve an older one.
    reuseExistingServer: false,
    timeout: 120_000,
  },
})
