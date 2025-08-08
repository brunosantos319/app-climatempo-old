/**
 * @author Bruno oliveira <bruno.oliveira@climatempo.com.br>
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
                  humidity {
                    relativeHumidity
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

      hourly.forEach((item): void => {
        const tmp = item.data.map(element => ({
          hour: parseInt(element.date.split(' ')[1], 10),
          humidity: element.humidity.relativeHumidity,
        }));

        response[item.locale.localeId] = {
          ...item.locale,
          data: tmp,
        };
      });

      return Object.freeze(response);
    };

    // Make request
    return new Http(token)
      .post(incoming)
      .then(response => resolve(format(response.data)))
      .catch(e => {
        Logger.log('GraphQL -> Resolver -> Hourly -> Humidity: ', e);
        reject(e);
      });
  });
