/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import moment from 'moment-timezone';
import * as RNLocalize from 'react-native-localize';

import Http from '~/lib/Http';
import Logger from '~/lib/Logger';
import DateUtil from '~/lib/Date';
import Rainbow from '~/lib/Rainbow';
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
                  sun{
                    sunshine
                    sunset
                  }
                  date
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
            }
          }
        `,
    };
    // Format response
    const format = ({data}: any): Fifteen => {
      const {fifteen} = data;
      const response = {};

      const timezone = RNLocalize.getTimeZone();
      const offset = Math.abs(moment.tz(timezone).utcOffset()) / 60;

      const suffix = `T${offset <= 9 ? '0' : ''}${offset}:00:00`;
      const today = moment.tz(timezone).format('DD/MM');

      fifteen.forEach((item): void => {
        const temp = item.data[0];
        const days = [];

        temp.weather.forEach(element => {
          const date = moment(`${element.date}${suffix}`).format('DD/MM');

          if (date !== today) {
            days.push({
              date,
              dayOfWeek: DateUtil.DayOfWeek(
                new Date(`${element.date}${suffix}`),
              ),
              humidity: element.humidity,
              icon:
                element.textIcon &&
                element.textIcon.icon &&
                element.textIcon.icon.day
                  ? element.textIcon.icon.day
                  : '',
              icons: {
                afternoon:
                  element.textIcon &&
                  element.textIcon.icon &&
                  element.textIcon.icon.afternoon
                    ? element.textIcon.icon.afternoon
                    : '',
                dawn:
                  element.textIcon &&
                  element.textIcon.icon &&
                  element.textIcon.icon.dawn
                    ? element.textIcon.icon.dawn
                    : '',
                morning:
                  element.textIcon &&
                  element.textIcon.icon &&
                  element.textIcon.icon.morning
                    ? element.textIcon.icon.morning
                    : '',
                night:
                  element.textIcon &&
                  element.textIcon.icon &&
                  element.textIcon.icon.night
                    ? element.textIcon.icon.night
                    : '',
              },
              rain: element.rain,
              rainbow: Rainbow(
                element.textIcon &&
                  element.textIcon.icon &&
                  element.textIcon.icon.morning
                  ? element.textIcon.icon.morning
                  : '',
                element.textIcon &&
                  element.textIcon.icon &&
                  element.textIcon.icon.afternoon
                  ? element.textIcon.icon.afternoon
                  : '',
              ),
              sun: element.sun,
              temperature: element.temperature,
              text:
                element.textIcon &&
                element.textIcon.text &&
                element.textIcon.text.pt
                  ? element.textIcon.text.pt
                  : '',
              wind: element.wind,
            });
          }
        });

        response[temp.locale.localeId] = {
          ...temp.locale,
          days,
        };
      });

      // $FlowFixMe
      return Object.freeze(response);
    };

    // Make request
    return new Http(token)
      .post(incoming)
      .then(response => resolve(format(response.data)))
      .catch(e => {
        Logger.log('GraphQL -> Resolver -> Fifteen -> Fetch: ', e);
        reject(e);
      });
  });
