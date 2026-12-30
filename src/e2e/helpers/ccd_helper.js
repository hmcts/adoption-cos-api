const idamHelper = require('./idam_helper');
const Axios = require("axios");
const https = require("https");

module.exports = {
  ccdDataStoreBaseUrl: process.env.CASE_DATA_STORE_BASEURL,

  async getHelper(user){
    let ccdEventHelper = new CCDEventHelper();
    await ccdEventHelper.init(this.ccdDataStoreBaseUrl, user);
    return ccdEventHelper
  }
}

class CCDEventHelper {
  axiosClient;
  eventTokens =  [];

  constructor() {}

  async init(ccdDataStoreBaseUrl, user) {
    let headers = {
      'Accept': '*/*',
      'Content-Type': 'application/json',
      'experimental': 'true'
    };

    if (user) {
      await idamHelper.setAdoptionWebIdamHeaders(headers, user);
    }

    this.axiosClient = Axios.create({
      baseURL: ccdDataStoreBaseUrl,
      headers: headers,
      httpsAgent: new https.Agent({
        rejectUnauthorized: false
      })
    });
  }

  async createCcdCase(eventId, caseData, caseType){
    if (!caseType) {
      caseType = 'A58';
    }
    let tokenRes = await this.axiosClient.get(`/case-types/${caseType}/event-triggers/${eventId}`);
    let token = tokenRes.data.token;
    let event = {id: eventId};
    let response = await this.axiosClient.post(`/case-types/${caseType}/cases`, {
      event: event,
      data: caseData,
      event_token: token,
    });
    let caseId = response.data.id;
    console.log(`CCD case ${caseId} created`);
    return caseId;
  }

  async startCcdEvent(caseId, eventId) {
    let tokenRes = await this.axiosClient.get(`/cases/${caseId}/event-triggers/${eventId}`);
    let eventToken = tokenRes.data.token;
    this.eventTokens[eventId] = eventToken;
    console.log(`CCD event ${eventId} started`);
    return eventToken;
  }

  async submitCcdEvent(caseId, eventId, eventData) {
    let eventToken = this.eventTokens[eventId];
    if (!eventToken) {
      eventToken = await this.startCcdEvent(caseId, eventId);
    }

    let event = { id: eventId };
    let response = await this.axiosClient.post(`/cases/${caseId}/events`, {
      event: event,
      data: eventData,
      event_token: eventToken,
    });

    this.eventTokens[eventId] = null;
    console.log(`CCD event ${eventId} submitted`);
    return response.data;
  }
}
