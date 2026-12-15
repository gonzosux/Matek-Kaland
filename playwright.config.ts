import { defineConfig } from '@playwright/test'

const baseURL = 'http://127.0.0.1:4173/Matek-Kaland/'
export default defineConfig({
  testDir: 'tests', timeout: 60000,
  testMatch: '**/*.spec.ts',
  workers: 2,
  use: {
    baseURL, viewport: { width: 1366, height: 1024 },
    hasTouch: true, isMobile: true, reducedMotion: 'reduce',
  },
  projects: [{ name: 'chromium', use: { browserName: 'chromium' } },
    { name: 'webkit', use: { browserName: 'webkit' } }],
  webServer: {
    command: 'npm run preview -- --base /Matek-Kaland/ --host 127.0.0.1 --port 4173 --strictPort --bypass-lock',
    url: baseURL,
  },
})
