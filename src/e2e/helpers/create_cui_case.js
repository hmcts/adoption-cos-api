const Axios = require('axios');
const https = require('https');
const utils = require('../utils/utils.js');
const idamHelper = require('../helpers/idam_helper');

module.exports.createCase = async () => {
    const url = process.env.CASE_DATA_STORE_BASEURL;
    let caseId;

    let newUser = {
      "forename": "User",
      "surname": "Test",
      "password": "AdoptionPassword@123",
      "roles": [
        // "caseworker",
        // "caseworker-adoption-caseworker",
        // "caseworker-adoption",
        // "adoption-citizen-user",
        // "citizen"
        { "code": "caseworker" },
        { "code": "caseworker-adoption-caseworker" },
        { "code": "caseworker-adoption" },
        { "code": "adoption-citizen-user" },
        { "code": "citizen" }
      ]
    };

    newUser.email = `adop-test.${Date.now()}@mailinator.com`;

    try {
      let createdAccount = await idamHelper.createTestAccount(newUser);
      console.log("Test account created");

      let headers = new Headers();
      headers.append('Accept',  '*/*');
      headers.append('Content-Type', 'application/json');
      headers.append('experimental', 'true');
      await idamHelper.setAdoptionWebIdamHeaders(headers, newUser);

      let axiosClient = Axios.create({
        baseURL: url,
        headers: headers,
        httpsAgent: new https.Agent({
          rejectUnauthorized: false
        })
      });

      let data = {
        applicant1FirstName: "Will",
        applicant1LastName: "Smith",
        applicant1Email: "willsmith@mailinator.com",
      };

      let tokenRes = await axiosClient.get('/case-types/A58/event-triggers/citizen-create-application');
      let token = tokenRes.data.token;
      let event = { id: "citizen-create-application" };
      let response = await axiosClient.post(`/case-types/A58/cases`, {
        data,
        event,
        event_token: token,
      });
      caseId = response.data.id;

      console.log("Test case created");

      tokenRes = await axiosClient.get(`${url}/cases/${caseId}/event-triggers/citizen-submit-application`);
      token = tokenRes.data.token;
      event = { id: "citizen-submit-application" };
      data = utils.data;
      response = await axiosClient.post(`/cases/${caseId}/events`, {
        event,
        data,
        event_token: token,
      });

      tokenRes = await axiosClient.get(`${url}/cases/${caseId}/event-triggers/citizen-add-payment`);
      token = tokenRes.data.token;
      event = { id: "citizen-add-payment" };
      data = utils.data;
      response = await axiosClient.post(`/cases/${caseId}/events`, {
        event,
        data,
        event_token: token,
      });
      console.log(`Test case submitted: ${caseId}`);
      return caseId;

    } catch (err) {
      console.log(err);
      console.log("could not create case");
    }

};
