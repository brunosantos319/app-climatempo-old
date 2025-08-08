/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import Http from '~/lib/Http';
import Logger from '~/lib/Logger';
import type {Find, Sun} from '../../_type';

export default ({localeIds, token}: Find): Promise<Sun | null | Error> =>
  new Promise((resolve, reject) => {
    const incoming = {
      query: `
          query {
            sun: getSunriseAndSunset(localeIds: [${localeIds.join()}]) {
              data {
                locale {
                  localeId: id
                }
                weather {
                  sunrise: sunshine
                  sunset
                }
              }
            }
          }
      `,
    };

    // Format response
    const format = ({data}) => {
      try {
        const {sun} = data;
        let tmp = null;

        if (sun && Array.isArray(sun) && sun.length) {
          tmp = sun.map(item => ({
            ...item.data[0].locale,
            ...item.data[0].weather[0],
          }));
        }

        return tmp;
      } catch (e) {
        Logger.log('GraphQL -> Resolver -> Sun -> Sunset -> Format: ', e);
      }
    };

    // Make request
    return new Http(token)
      .post(incoming)
      .then(response => resolve(format(response.data)))
      .catch(e => {
        Logger.log('GraphQL -> Resolver -> Sun -> Sunset: ', e);
        reject(e);
      });
  });
