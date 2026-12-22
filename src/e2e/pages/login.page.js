const config = require('../config');
const { I } = inject();
const baseUrl = config.baseUrl;
module.exports = {
  fields: {
      email: '#email',
      password: '#password',
      continueButton: 'form button.govuk-button[type="submit"]',
    },

  async loginToExUI(user) {
    console.log('login page signIn');
   // await I.retry(3).goToPage(baseUrl);
    this.fillField(this.fields.email, user.email);
    await this.clickContinue();
    this.fillField(this.fields.password, user.password);
    await this.clickContinue();
    await I.wait(5);
  },

  async fillField(field, value) {
    await I.retry(3).waitForSelector(field,60);
    await I.retry(3).fillField(field, value);
  },

  async clickContinue() {
    await I.retry(3).waitForEnabled(this.fields.continueButton, 10);
    await I.retry(3).click(this.fields.continueButton);
  },
};
