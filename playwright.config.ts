
import dotenv from 'dotenv';
import { defineConfig, devices } from '@playwright/test';

dotenv.config();

export default defineConfig({

  // Location of all test files
  testDir: './tests',

  // Global setup and teardown
  globalSetup: './utils/globalSetup.ts',
  globalTeardown: './utils/globalTeardown.ts',

  // Run tests in parallel
  fullyParallel: true,

  // Prevent accidental test.only in CI
  forbidOnly: !!process.env.CI,

  // Retry failed tests in CI
  retries: process.env.CI ? 2 : 0,

  // Number of parallel workers
  workers: process.env.CI ? 2 : undefined,

  // Generate HTML report
  reporter: [
    ['list'],
    ['html', { open: 'never' }]
  ],

  // Common settings for all tests
  use: {
    baseURL: 'https://www.saucedemo.com',
    testIdAttribute: 'data-test',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    actionTimeout: 10000,
    navigationTimeout: 30000
  },




projects: [
  // Project 1: Generate authentication states
  {
    name: 'setup',
    testMatch: /(?:auth\.setup\.spec|multipleUsers\.setup)\.ts$/,
    use: {
      ...devices['Desktop Chrome']
    }
  },

  // Project 2: Normal Chromium tests
 {
  name: 'chromium',
  testIgnore: /(?:auth\.setup\.spec\.ts|multipleUsers\.setup\.ts|authenticatedUser\.spec\.ts|authenticationFixtures\.spec\.ts|authenticatedState\.spec\.ts)$/,
  use: {
    ...devices['Desktop Chrome']
  }
},

  // Project 3: Authenticated Chromium tests
  {
    name: 'chromium-auth',
    testMatch: /(?:authenticatedUser|authenticationFixtures|authenticatedState)\.spec\.ts$/,
    dependencies: ['setup'],
    use: {
      ...devices['Desktop Chrome'],
      storageState: 'playwright/.auth/user.json'
    }
  },

  // Project 4: Firefox tests
  {
    name: 'firefox',
    testIgnore: /(?:auth\.setup\.spec|multipleUsers\.setup)\.ts$/,
    use: {
      ...devices['Desktop Firefox']
    }
  },

  // Project 5: WebKit tests
  {
    name: 'webkit',
    testIgnore: /(?:auth\.setup\.spec|multipleUsers\.setup)\.ts$/,
    use: {
      ...devices['Desktop Safari']
    }
  }
],

  // Test execution timeout
  timeout: 30000,

  // Assertion timeout
  expect: {
    timeout: 5000
  }
});
