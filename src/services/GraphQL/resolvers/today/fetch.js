/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import 'moment/locale/pt-br';

import Http from '~/lib/Http';
import Logger from '~/lib/Logger';
import Rainbow from '~/lib/Rainbow';
import type {Find} from '../../_type';

export default async ({localeIds, token}: Find): Promise<any | Error> =>
  new Promise((resolve, reject) => {
    const incoming = {
      query: `
          query {
            today: getWeatherToday(localeIds: [${localeIds.join()}]) {
              data {
                locale {
                  localeId: id
                }
                weather {
                  temperature {
                    max
                    min
                  }
                  rain {
                    probability
                      precipitation
                    }
                    wind {
                      direction
                        maxVelocity
                      }
                      humidity {
                        min
                        max
                      }
                      textIcon {
                        text {
                        pt
                      }
                      icons: icon {
                          dawn
                          morning
                          afternoon
                          night
                        }
                      }
                    }
                  }
                }
              }
        `,
    };

    // Format response
    const format = ({data}: any): any => {
      const {today} = data;
      const response = {};

      today.forEach(item => {
        const temp = item.data[0];

        response[temp.locale.localeId] = {
          ...temp.weather[0].temperature,
          humidity: temp.weather[0].humidity,
          icons: temp.weather[0].textIcon.icons,
          localeId: temp.locale.localeId,
          rain: temp.weather[0].rain,
          rainbow: Rainbow(
            temp.weather[0].textIcon.icons.morning,
            temp.weather[0].textIcon.icons.afternoon,
          ),
          text: temp.weather[0].textIcon.text.pt,
          wind: temp.weather[0].wind,
        };
      });

      return Object.freeze(response);
    };

    // Make request
    return new Http(token)
      .post(incoming)
      .then(response => resolve(format(response.data)))
      .catch(e => {
        Logger.log('GraphQL -> Resolver -> Today -> Fetch: ', e);
        reject(e);
      });
  });
