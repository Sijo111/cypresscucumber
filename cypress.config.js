const { defineConfig } = require("cypress");

module.exports = defineConfig({
  reporter: 'cypress-mochawesome-reporter',
  screenshotOnRunFailure:true,
  chromeWebSecurity:false,
  experimentalStudio:true,
  defaultCommandTimeout:6000,
  pageLoadTimeout:60000,
  retries:{
    runMode:1,
    openMode:0
  },
    env:{
      dev:{
        url:"https://practicetestautomation.com/practice-test-login/",
        username:"student",
        password:"Password123"
      },
      test:{
        url:"https://practicetestautomation.com/practice-test-login/",
        username:"student",
        password:"Password123"
      },

      production:{
        url:"https://practicetestautomation.com/practice-test-login/",
        username:"student",
        password:"Password123"
      }

    },
    e2e: {
      setupNodeEvents(on, config) {
        require('cypress-mochawesome-reporter/plugin')(on);
        // implement node event listeners here
      },
      baseUrl:"https://practicetestautomation.com/"
  },
});
