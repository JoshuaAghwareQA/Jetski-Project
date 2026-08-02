// cypress.config.js
const { defineConfig } = require("cypress");


module.exports = defineConfig({
  e2e: {

    // baseUrl: All cy.visit("/login") calls become https://yourapp.com/login
    baseUrl: "https://jetski-admin.web.app/",


    // How long Cypress waits for an element before failing (milliseconds)
    defaultCommandTimeout: 6000,    // 6 seconds


    // How long to wait for page loads
    pageLoadTimeout: 30000,          // 30 seconds


    // How long to wait for cy.request() API calls
    responseTimeout: 10000,          // 10 seconds


    // Screenshot settings
    screenshotsFolder: "cypress/screenshots",
    screenshotOnRunFailure: true,    // auto-screenshot when test fails


    // Video settings
    videosFolder: "cypress/videos",
    video: true,                     // record video of every run


    // Retry logic — re-run failed tests automatically
    retries: {
      runMode: 2,   // retry 2 extra times in "cypress run" (CI)
      openMode: 0,  // no retries in interactive mode
    },


    // Environment variables — access with Cypress.env("KEY")
    env: {
      apiUrl:    "https://jetski-admin.web.app/",
      adminUser: "admin@example.com",
      adminPass: "SuperSecure123",
    },


    // Test file pattern — Cypress looks for .cy.js files
    specPattern: "cypress/e2e/**/*.cy.{js,jsx,ts,tsx}",


  },
});

export default {
  e2e: {
    testIsolation: true,
    chromeWebSecurity: false
  }
};