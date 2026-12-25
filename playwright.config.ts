import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config();

export default defineConfig({

  testDir: './test',

  fullyParallel: true,

  forbidOnly: !!process.env.CI,

  retries: 0,

  workers: 2,

  reporter: [[`html`, {
    outputFolder: 'playwright-report',
    open: 'never'
  }],
  [`list`],
  [`junit`, { outputFile: `reports/junit/result.xml` }],
  [`json`, { outputFile: `reports/json/result.json` }],
  [`allure-playwright`, { resultsDir: 'allure-results' }]
  ],

  timeout: 30000,

  expect: {
    timeout: 5000,
  },

  use: {
    baseURL: process.env.WEBSITE_URL,

    browserName: 'chromium',

    headless: false,

    screenshot: 'only-on-failure',

    trace: 'on-first-retry',

    video: 'retain-on-failure',
  },

});