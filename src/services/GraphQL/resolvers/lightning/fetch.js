/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import Http from '~/lib/Http';
import Logger from '~/lib/Logger';
import type {Lightning, Find} from '../../_type';

export default async ({localeIds, token}: Find): Promise<Lightning | Error> =>
  new Promise((resolve, reject) => {
    const incoming = {
      query: `
          query {
            lightning: getWeatherLightning(localeIds: [${localeIds.join()}]) {
              response {
                total
              }
              data {
                locale {
                  localeId: id
                }
              }
            }
          }
        `,
    };

    // Format response
    const format = ({data}: any): Lightning => {
      const {lightning} = data;
      const response = {};

      lightning.forEach(bolt => {
        if (
          bolt &&
          bolt.data &&
          Array.isArray(bolt.data) &&
          bolt.data.length &&
          bolt.data[0].locale &&
          bolt.data[0].locale.localeId &&
          bolt.response
        ) {
          response[bolt.data[0].locale.localeId] = bolt.response.total
            ? bolt.response.total
            : 0;
        }
      });

      // $FlowFixMe
      return Object.freeze(response);
    };

    // Make request
    return new Http(token)
      .post(incoming)
      .then(response => resolve(format(response.data)))
      .catch(e => {
        Logger.log('GraphQL -> Resolver -> Lightning -> Fetch: ', e);
        reject(e);
      });
  });
