// playwright.config.js
import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',           // folder where your tests are
  timeout: 30000,
  retries: 0,
  reporter: [['html', { outputFolder: 'playwright-report', open: 'never' }]], // generate HTML report
  use: {
    baseURL: 'http://localhost:3000', // your running Next.js dev server
    extraHTTPHeaders: {
      'Accept': 'application/json',
    },
  },
});
