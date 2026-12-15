const config = require('../config');
const { I } = inject();
const baseUrl = config.baseUrl;
module.exports = {
  fields: {
      email: '#email',
      password: '#password',
      continueButton: 'button[type="submit"]'
    },

  async loginToExUI(user) {
    console.log('login page signIn');
   // await I.retry(3).goToPage(baseUrl);
    await I.retry(3).waitForSelector(this.fields.email,60);
    await I.retry(3).fillField(this.fields.email, user.email);
    await I.retry(3).click(this.fields.continueButton);
    await I.retry(3).waitForSelector(this.fields.password,60);
    await I.retry(3).fillField(this.fields.password, user.password);
    await I.retry(3).click(this.fields.continueButton);
    await I.wait(5);
  },

};
