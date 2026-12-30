const utils = require('../utils/utils.js');
const idamHelper = require('../helpers/idam_helper');
const ccdHelper = require('../helpers/ccd_helper');

// An E2E helper that creates a temporary citizen user, creates an adoption case,
// then submits the case through create, submit, and add-payment CCD events.
module.exports.createCase = async () => {
  let newCitizenUser = {
    "forename": "User",
    "surname": "Test",
    "password": "AdoptionPassword@123",
    "roles": [
      { "code": "citizen" }
    ]
  };

  newCitizenUser.email = `adop-test.${Date.now()}@mailinator.com`;

  try {
    await idamHelper.createTestAccount(newCitizenUser);
    console.log("CUI - Test account created");
  } catch (err) {
    console.error('CUI - fail to create citizen account', err);
    throw err;
  }

  let ccdEventHelper = await ccdHelper.getHelper(newCitizenUser);

  let caseId;

  let data = {
    applicant1FirstName: "Will",
    applicant1LastName: "Smith",
    applicant1Email: "willsmith@mailinator.com",
  };

  try {
    const eventId = 'citizen-create-application';
    caseId = await ccdEventHelper.createCcdCase(eventId, data);
    console.log("CUI - Test case created");
  } catch (err) {
    console.error('CUI - fail to create case', err);
    throw err;
  }

  try {
    const eventId = 'citizen-submit-application';
    data = utils.data;
    await ccdEventHelper.startCcdEvent(caseId, eventId);
    await ccdEventHelper.submitCcdEvent(caseId, eventId, data);
  } catch (err) {
    console.error('CUI - fail to submit case', err);
    throw err;
  }

  try {
    const eventId = 'citizen-add-payment';
    data = utils.data;
    await ccdEventHelper.startCcdEvent(caseId, eventId);
    await ccdEventHelper.submitCcdEvent(caseId, eventId, data);
    console.log(`CUI - Test case submitted: ${caseId}`);
  } catch (err) {
    console.error('CUI - fail to add payment', err);
    throw err;
  }

  return caseId;
};
