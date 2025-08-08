/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */

import Http from '~/lib/Http';
import Logger from '~/lib/Logger';
import type {Find} from '../../_type';

export default async ({localeIds, token}: Find): Promise<any | Error> =>
  new Promise((resolve, reject) => {
    const incoming = {
      query: `
        query {
          hourly: getWeatherHourly(localeIds: [${localeIds.join()}]) {
            locale {
              localeId: id
              cityId: city
              region
              uf
            }
            data {
              date
              wind {
                velocity
                direction
              }
            }
          }
        }
        `,
    };

    // Format response
    const format = ({data}: any): any => {
      const {hourly} = data;
      const response = {};

      hourly.forEach(item => {
        const wind = item.data.map(element => ({
          ...element.wind,
          hour: parseInt(element.date.split(' ')[1], 10),
        }));

        response[item.locale.localeId] = {
          ...item.locale,
          data: wind,
        };
      });

      return Object.freeze(response);
    };

    // Make request
    return new Http(token)
      .post(incoming)
      .then(response => resolve(format(response.data)))
      .catch(e => {
        Logger.log('GraphQL -> Resolver -> Hourly -> Wind: ', e);
        reject(e);
      });
  });
