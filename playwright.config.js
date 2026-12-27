
const { defineConfig } = require('@playwright/test');
require('dotenv').config();

const testConfig = require('./config/testConfig');

module.exports = defineConfig({
  testDir: './tests',

  fullyParallel: true,

  forbidOnly: !!process.env.CI,

  retries: process.env.CI ? 2 : 0,

  workers: process.env.CI ? 2 : undefined,

  reporter: [
    ['list'],
    ['html', { outputFolder: 'reports/html', open: 'never' }],
    ['json', { outputFile: 'reports/json/report.json' }],
    ['junit', { outputFile: 'reports/junit/results.xml' }]
  ],

  timeout: testConfig.timeout,

  expect: {
    timeout: testConfig.expectTimeout
  },

  use: {
    baseURL: testConfig.baseURL,

    headless: true,

    screenshot: 'only-on-failure',

    trace: 'retain-on-failure',

    video: 'retain-on-failure'
  },

  projects: [
    {
      name: 'chromium',
      use: {
        browserName: 'chromium'
      }
    },
    {
      name: 'firefox',
      use: {
        browserName: 'firefox'
      }
    },
    {
      name: 'webkit',
      use: {
        browserName: 'webkit'
      }
    }
  ]

});
