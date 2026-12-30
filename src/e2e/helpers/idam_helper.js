const otplib = require('otplib');

module.exports = {
  s2sUrl: process.env.TEST_S2S_URL,
  idamUrl: process.env.IDAM_API_BASEURL,
  idamTestingUrl: process.env.IDAM_TESTING_API_BASEURL,
  microservice: process.env.ADOPTION_WEB_MICROSERVICE,
  idamClientId: process.env.ADOPTION_WEB_CLIENT_ID,
  idamClientSecret: process.env.IDAM_CLIENT_SECRET,
  oneTimePassword: otplib.authenticator.generate(process.env.S2S_SECRET_WEB),

  redirectUri: 'http://localhost:3001/receiver', //doesn't matter for cos-api
  idamSysUser: {
    email: process.env.IDAM_SYSTEM_UPDATE_USERNAME,
    password: process.env.IDAM_SYSTEM_UPDATE_PASSWORD
  },

  // simple caches, as just for short living testing script
  s2sSecret: '',
  userAccessTokens: [],


  async getS2sToken() {
    // get token if not in cache
    if (!this.s2sSecret) {
      const headers = new Headers();
      headers.append('Content-Type', 'application/json');

      const rsp = await fetch(`${this.s2sUrl}/lease`, {
        method: 'POST',
        headers: headers,
        body: JSON.stringify({
          'microservice': this.microservice,
          'oneTimePassword': this.oneTimePassword
        }),
      });
      if (!rsp.ok) throw new Error(`Fail to get s2s token, ${rsp.status} ${await rsp.text()}`);
      this.s2sSecret = await rsp.text();
    }
    return this.s2sSecret;
  },

  async createTestAccount(user) {
    if (!user) throw new Error('User is null');
    if (!user.email) throw new Error('User email is null');
    if (!user.password) throw new Error('User password is null');
    if (!user.forename) throw new Error('User forename is null');
    if (!user.surname) throw new Error('User surname is null');
    if (!user.roles) throw new Error('User roleNames is null');

    const headers = new Headers();
    headers.append('Content-Type', 'application/json');
    await this.setAdoptionWebIdamHeaders(headers, this.idamSysUser);

    const rsp = await fetch(`${this.idamUrl}/testing-support/accounts`, {
      method: 'POST',
      headers: headers,
      body: JSON.stringify({
        password: user.password,
        email: user.email,
        forename: user.forename,
        surname: user.surname,
        roles: user.roles
      })
    });

    if (!rsp.ok) {
      throw new Error(`Fail to create test account, ${rsp.status} ${await rsp.text()}`);
    }
    return await rsp.json();
  },

  async setAdoptionWebIdamHeaders(headers, user) {
    if (headers.append && typeof headers.append == 'function') {
      headers.append('ServiceAuthorization', await this.getS2sToken());
      if (user) {
        headers.append('Authorization', `Bearer ${await this.oAuthToken(user)}`);
      }
    } else {
      headers['ServiceAuthorization'] = await this.getS2sToken();
      if (user) {
        headers['Authorization'] = `Bearer ${await this.oAuthToken(user)}`;
      }
    }
    return headers;
  },

  async oAuthToken(user) {
    if (!user.email) throw new Error('User email is null');
    if (!user.password) throw new Error('User password is null');

    let accessToken = this.userAccessTokens[user.email];
    // get token if not in cache
    if (!accessToken) {
      const headers = new Headers();
      headers.append("Content-Type", "application/x-www-form-urlencoded");

      const body = new URLSearchParams();
      body.append("client_id", this.idamClientId);
      body.append("client_secret", this.idamClientSecret);
      body.append("redirect_uri", this.redirectUri);
      body.append("username", user.email);
      body.append("password", user.password);
      body.append("scope", "openid profile roles");
      body.append("grant_type", "password");

      const rsp = await fetch(`${this.idamUrl}/o/token`, {
        method: 'POST',
        headers: headers,
        body: body,
        redirect: 'follow'
      });

      if (!rsp.ok) throw new Error(`Fail to get access token, ${rsp.status} ${await rsp.text()}`);

      let rspJson = await rsp.json();
      accessToken = rspJson.access_token;
      this.userAccessTokens[user.email] = accessToken;
    }

    return accessToken;
  }
}
