import { defineConfig } from '@playwright/test'
const production = process.env.PREVIEW === '1'
const baseURL = production ? 'http://127.0.0.1:4173' : 'http://127.0.0.1:5173'
export default defineConfig({
  use: { channel: 'chrome', baseURL, launchOptions: { args: ['--enable-unsafe-swiftshader'] } },
  webServer: {
    command: 'npm run ' + (production ? 'preview' : 'dev') + ' -- --host 127.0.0.1',
    url: baseURL,
    reuseExistingServer: true,
  },
  workers: 1,
  timeout: 90000,
})
