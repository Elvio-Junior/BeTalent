const { defineConfig } = require("cypress");
require('dotenv').config({
  path: `.env.${process.env.NODE_ENV || 'dev'}`
})

module.exports = defineConfig({

  e2e: {
    baseUrl: process.env.BASE_URL,
    env: {
      password: process.env.PASSWORD
    },
  },
    reporter: 'cypress-mochawesome-reporter',
    reporterOptions: {
      reportDir: 'cypress/reports',
      charts: true,
      reportPageTitle: 'Sauce Demo - QA Testing Project',
      embeddedScreenshots: true,
      inlineAssets: true,
      saveAllAttempts: false
    },
});
