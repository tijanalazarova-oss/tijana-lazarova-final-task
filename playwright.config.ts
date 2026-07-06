import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  
  fullyParallel: true,
 
  forbidOnly: !!process.env.CI,
  
  retries: process.env.CI ? 2 : 0,
  
  workers: process.env.CI ? 1 : undefined,
  
  name: 'automation-exercise',
  use: {
    baseURL: 'https://automationexercise.com',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    storageState: undefined,
  },

  testMatch: '**/finalTask.spec.ts',

  reporter: [
    ['html'],
    ['allure-playwright']
  ],

  projects: [
    {
      name: 'automation-exercise',
      use: {
        ...devices['Desktop Chrome'],
        browserName: 'chromium',
      },
    },
  
  ],


});
