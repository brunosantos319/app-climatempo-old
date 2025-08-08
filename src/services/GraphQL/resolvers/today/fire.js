/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import 'moment/locale/pt-br';

import Http from '~/lib/Http';
import Logger from '~/lib/Logger';
import type {Find} from '../../_type';

export default async ({localeIds, token}: Find): Promise<any | Error> =>
  new Promise((resolve, reject) => {
    const incoming = {
      query: `
          query {
           focus: getWeatherFire(localeIds: [${localeIds.join()}]) {
              response {
                total
              }
           }
        }
      `,
    };

    // Format response
    const format = ({data}: any): any => {
      const {focus} = data;
      const response = {};

      focus.forEach((item, index) => {
        const {total} = item && item.response ? item.response : {total: 0};
        if (item && localeIds[index]) {
          response[localeIds[index]] = {
            fireFocus: total,
          };
        }
      });

      return Object.freeze(response);
    };

    // Make request
    return new Http(token)
      .post(incoming)
      .then(response => resolve(format(response.data)))
      .catch(e => {
        Logger.log('GraphQL -> Resolver -> Today -> Fire: ', e);
        reject(e);
      });
  });
