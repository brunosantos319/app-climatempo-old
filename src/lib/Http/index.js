/**
 * @author Fábio Pereira <fabio.pereira.gti@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import axios from 'axios';
import * as RNLocalize from 'react-native-localize';
import Constants from '~/config/Constants';

class Http {
  authorization: string;
  client: Object;

  // Constructor
  constructor(authorization: string | null = null): void {
    // $FlowFixMe
    this.authorization = authorization;
    // $FlowFixMe
    this.client = axios.create({
      baseURL: Constants.BASE_URL,
      timeout: 180000,
    });
  }

  // Make POST request
  post(data: any): Promise<any> {
    let timezone = null;

    try {
      timezone = RNLocalize.getTimeZone();
    } catch (e) {}

    let config = null;
    // $FlowFixMe
    if (this.authorization) {
      config = {
        headers: {
          Authorization: `Bearer ${this.authorization}`,
          Timezone: timezone,
        },
      };
    }

    // $FlowFixMe
    return this.client.post(Constants.URL, data, config);
  }
}

export default Http;
