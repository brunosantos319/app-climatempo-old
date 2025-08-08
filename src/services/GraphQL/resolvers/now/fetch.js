/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import moment from 'moment';
import 'moment/locale/pt-br';

import Http from '~/lib/Http';
import Logger from '~/lib/Logger';
import Icons from '~/lib/Icons';
import type {Find} from '../../_type';

export default async ({localeIds, token}: Find): Promise<any | Error> =>
  new Promise((resolve, reject) => {
    const incoming = {
      query: `
          query {
            now: getWeatherNow(localeIds: [${localeIds.join()}]) {
              data {
                locale {
                  localeId: id
                  cityId: city
                  city: name
                  neighborhood: name
                  region
                  uf
                }
                weather {
                  date
                  temperatureNow: temperature
                  icon
                  shortPhrase: condition
                  thermalSensation: sensation
                  windDirection
                  windVelocity
                  humidity
                  pressure
                }
              }
            }
          }
        `,
    };
    // Format response
    const format = ({data}: any): any => {
      const {now} = data;
      const response = {};

      now.forEach(item => {
        const temp = item.data[0];
        response[temp.locale.localeId] = {
          ...temp.locale,
          ...temp.weather[0],
          date: moment().locale('pt-br').format('ddd, HH:mm'),
          icon: Icons(String(temp.weather[0].icon)),
          image: null,
        };
      });

      return Object.freeze(response);
    };

    // Make request
    return new Http(token)
      .post(incoming)
      .then(response => resolve(format(response.data)))
      .catch(e => {
        Logger.log('GraphQL -> Resolver -> Now -> Fetch: ', e);
        reject(e);
      });
  });
