import { defineConfig } from '@playwright/test'

export default defineConfig({
  testDir: './tests',
  use: {
    baseURL: 'http://127.0.0.1:4189/listenify/',
    channel: process.env.LISTENIFY_CHROME ? 'chrome' : undefined,
    browserName: 'chromium',
  },
  webServer: {
    command: 'node tests/serve-build.mjs',
    url: 'http://127.0.0.1:4189/listenify/',
  },
})
