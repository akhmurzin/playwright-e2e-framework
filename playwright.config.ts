import { defineConfig, devices } from '@playwright/test';

// The site under test. Override with BASE_URL to point the suite at another environment.
const baseURL = process.env.BASE_URL ?? 'https://mb.io';

// File name suffixes decide where a test runs:
//   *.spec.ts         desktop browsers (chromium, firefox, webkit)
//   *.mobile.spec.ts  the emulated phone only
//   *.api.spec.ts     no browser, runs once
const mobileTests = /.*\.mobile\.spec\.ts/;
const apiTests = /.*\.api\.spec\.ts/;

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,

  // Retries only in CI, where a retry also records a trace. Locally a failure should fail.
  retries: process.env.CI ? 1 : 0,

  // The target is a live production site, so the suite stays at two parallel workers.
  workers: 2,

  timeout: 30_000,
  expect: { timeout: 10_000 },

  reporter: process.env.CI
    ? [['list'], ['html', { open: 'never' }], ['github']]
    : [['list'], ['html', { open: 'never' }]],

  use: {
    baseURL,
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
  },

  projects: [
    {
      name: 'chromium',
      testIgnore: [mobileTests, apiTests],
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      testIgnore: [mobileTests, apiTests],
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      testIgnore: [mobileTests, apiTests],
      use: { ...devices['Desktop Safari'] },
    },
    {
      name: 'mobile',
      testMatch: mobileTests,
      use: { ...devices['Pixel 7'] },
    },
    {
      name: 'api',
      testMatch: apiTests,
    },
  ],
});
