import { defineConfig } from '@playwright/test';

const baseURL = 'http://127.0.0.1:6206';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  workers: 2,
  use: { baseURL, browserName: 'chromium' },
  webServer: {
    command: 'npm run preview -- --port 6206',
    url: baseURL,
    reuseExistingServer: false,
  },
});
