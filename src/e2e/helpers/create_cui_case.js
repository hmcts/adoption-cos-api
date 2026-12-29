const Axios = require('axios');
const otplib = require('otplib');
const https = require('https');
const utils = require('../utils/utils.js');

module.exports.createCase = async () => {

    const clientId = process.env.ADOPTION_WEB_CLIENT_ID;
    const s2sSecret = process.env.S2S_SECRET_WEB;
    const idamSecret = process.env.IDAM_CLIENT_SECRET;
    const url = process.env.CASE_DATA_STORE_BASEURL;
    const s2sUrl = process.env.TEST_S2S_URL;
    const idamUrl = process.env.IDAM_API_BASEURL;
    const oneTimePassword = otplib.authenticator.generate(s2sSecret);
    const callbackUrl = "http://localhost:3001/receiver";
    let s2sAuth;
    let caseId;

    const agent = new https.Agent({
      rejectUnauthorized: false
    });

    let newUser = {
        "password": "AdoptionPassword@123",
        "user":{
          "forename": "User",
          "surname": "Test",
          "roleNames": ["caseworker", "caseworker-adoption-caseworker", "caseworker-adoption", "citizen"]
        }
    };

    newUser.user.email = `adop-test.${Date.now()}@mailinator.com`;

    try {
        let s2sAuthRequest = await Axios.post(`${s2sUrl}/lease`, { "microservice": process.env.ADOPTION_WEB_MICROSERVICE, "oneTimePassword": oneTimePassword }, { httpsAgent: agent });
        s2sAuth = s2sAuthRequest.data;
        let createdAccount = await Axios.post(`${idamUrl}/test/idam/users`, newUser, { httpsAgent: agent });

        console.log("Test account created");
        let idamData = `username=${newUser.email}&password=${newUser.password}&client_id=${clientId}&client_secret=${idamSecret}&grant_type=password&redirect_uri=${callbackUrl}&scope=openid%20profile%20roles`;
        let idamAccess = await Axios.post(`${idamUrl}/o/token`, idamData, { httpsAgent: agent });
        let idamToken = idamAccess.data.access_token;

        console.log("Test account logged in");

        let axiosClient = Axios.create({
            baseURL: url,
            headers: {
                Authorization: 'Bearer ' + idamToken,
                ServiceAuthorization: s2sAuth,
                experimental: 'true',
                Accept: '*/*',
                'Content-Type': 'application/json',
            },
            httpsAgent: new https.Agent({
              rejectUnauthorized: false
            })
        });

        let event = { id: "citizen-create-application" };

        data = {
            applicant1FirstName: "Will",
            applicant1LastName: "Smith",
            applicant1Email: "willsmith@mailinator.com",
        };

        tokenRes = await axiosClient.get(`/case-types/A58/event-triggers/citizen-create-application`);
        token = tokenRes.data.token;
        event = { id: "citizen-create-application" };
        response = await axiosClient.post(`/case-types/A58/cases`, {
            event,
            data,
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
        console.log("could not create case");
    }

};
