const utils = require('../utils/utils.js');
const cui = require('./create_cui_case.js');
const ccdHelper = require("./ccd_helper");

// An E2E helper that creates a citizen case, then uses a system user to
// submit the local authority portal event and return the completed case ID.
module.exports.createCompleteCase = async () => {
  const caseId = await cui.createCase();
  await laPortalCase(caseId);
  return caseId;
}

const laPortalCase = async (caseId) => {
  const sysUser = process.env.IDAM_SYSTEM_UPDATE_USERNAME;
  const sysUserPassword = process.env.IDAM_SYSTEM_UPDATE_PASSWORD;

  let ccdEventHelper = await ccdHelper.getHelper({
    email: sysUser,
    password: sysUserPassword
  });

  let data = utils.caseDataLa;
  try {
    const eventId = 'local-authority-application-submit';
    await ccdEventHelper.startCcdEvent(caseId, eventId);
    await ccdEventHelper.submitCcdEvent(caseId, eventId, data);
  } catch (err) {
    console.error('LA - fail to submit case', err);
    throw err;
  }
};
