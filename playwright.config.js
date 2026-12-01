const { defineConfig } = require('@playwright/test');
module.exports = defineConfig({

  testDir: './tests',

  fullyParallel: true,

  forbidOnly: !!process.env.CI,

  retries: process.env.CI ? 2 : 0,

  workers: process.env.CI ? 1 : undefined,

  reporter: 'html',

  use: {
   headless: !!process.env.CI,
    trace: 'on',
    screenshot: 'on',
    //video: 'off',
    channel: 'chrome',

    trace: 'retain-on-failure',

    screenshot: 'only-on-failure',

    //video: 'retain-on-failure',
    //Passing the URL Shield Credential  
    httpCredentials: {
      username: 'engie_preprod',
      password: 'L!on8_Morn!ng$Sky'
    },
    //Storing authentication
    storageState: 'playwright/.auth/auth.json',
    ignoreHTTPSErrors: true
  },

  projects: [

    {
      name: 'setup',
      testMatch: /.*auth\.setup\.js/,
    },
    {
      name: 'chromium',
      dependencies: ['setup'],
    }
  ]

});