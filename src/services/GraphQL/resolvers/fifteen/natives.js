/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import moment from 'moment';
import 'moment/locale/pt-br';

import Http from '~/lib/Http';
import Logger from '~/lib/Logger';
import Natives from '~/lib/Natives';
import type {Fifteen, Find} from '../../_type';

export default async ({localeIds, token}: Find): Promise<any> =>
  new Promise((resolve, reject) => {
    const incoming = {
      query: `
          query {
            fifteen: getWeatherNextFifteenDays(localeIds: [${localeIds.join()}]) {
              data {
                locale {
                  localeId: id
                  cityId: city
                  region
                }
                weather {
                  date
                  skin: skindryness {
                    condition
                  }
                  coldFlu: flu {
                    condition
                  }
                  mosquito {
                    condition
                  }
                  uv {
                    max
                  }
                }
              }
            }
          }
        `,
    };
    // Format response
    const format = ({data}: any): Fifteen => {
      const {fifteen} = data;
      const response = {};

      fifteen.forEach((item): void => {
        const temp = item.data[0];
        const natives = temp.weather.map(element => {
          return {
            coldFlu: Natives.ColdAndFlu(element.coldFlu.condition),
            date: moment(element.date).format('DD/MM'),
            mosquito: Natives.Mosquito(element.mosquito.condition),
            skin: Natives.Skin(element.skin.condition),
            uv: Natives.Uv(parseInt(element.uv.max, 10)),
          };
        });

        response[temp.locale.localeId] = {
          ...temp.locale,
          natives,
        };
      });

      // $FlowFixMe
      return response;
    };

    // Make request
    return new Http(token)
      .post(incoming)
      .then(response => resolve(format(response.data)))
      .catch(e => {
        Logger.log('GraphQL -> Resolver -> Fifteen -> Natives: ', e);
        reject(e);
      });
  });
