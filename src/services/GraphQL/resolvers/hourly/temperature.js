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
                temperature {
                  temperature
                }
                humidity {
                  relativeHumidity
                }
                icon {
                  dawn
                  morning
                  afternoon
                  night
                  day
                }
              }
            }
          }
        `,
    };

    // Format response
    const format = ({data}: any): any => {
      const {hourly} = data;
      const cities = {};

      for (let i = 0; i < hourly.length; i += 1) {
        const temperatures = [];

        for (let j = 0; j < hourly[i].data.length; j += 1) {
          let icon = null;

          const hour = parseInt(
            hourly[i].data[j].date.split(' ')[1].substring(0, 2),
            10,
          );

          if (hour < 6) {
            icon = hourly[i].data[j].icon.dawn;
          } else if (hour >= 6 && hour < 12) {
            icon = hourly[i].data[j].icon.morning;
          } else if (hour >= 12 && hour < 18) {
            icon = hourly[i].data[j].icon.afternoon;
          } else {
            icon = hourly[i].data[j].icon.night;
          }

          temperatures.push({
            hour,
            humidity: parseInt(hourly[i].data[j].humidity.relativeHumidity, 10),
            icon,
            temperature: parseInt(
              hourly[i].data[j].temperature.temperature,
              10,
            ),
          });

          if (j === 23) {
            Object.freeze(temperatures);
          }
        }

        cities[hourly[i].locale.localeId] = {
          ...hourly[i].locale,
          data: temperatures,
        };
      }

      return Object.freeze(cities);
    };

    // Make request
    return new Http(token)
      .post(incoming)
      .then(response => resolve(format(response.data)))
      .catch(e => {
        Logger.log('GraphQL -> Resolver -> Hourly -> Temperature: ', e);
        reject(e);
      });
  });
