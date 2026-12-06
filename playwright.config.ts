import 'dotenv/config';
import { defineConfig } from '@playwright/test';


export default defineConfig({
  testDir: './tests',
  fullyParallel: false,
  retries: 0,
  reporter: [
    ['list'],
    ['html', { outputFolder: 'playwright-report', open: 'never' }]
  ],
  use: {
    baseURL: 'http://localhost:3004',
    extraHTTPHeaders: {
      Accept: 'application/json'
    },
    trace: 'on',
  },
});