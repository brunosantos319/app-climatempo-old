/**
 * @author Bruno oliveira <bruno.oliveira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import Http from '~/lib/Http';
import Logger from '~/lib/Logger';
import type {Meteorological, User} from '../../_type';

export default async ({token}: User): Promise<Meteorological | Error> =>
  new Promise((resolve, reject) => {
    const incoming = {
      query: `
          query {
            meteorological: getWeatherPreferences {
              chill
              heat
              rain
            }
          }
        `,
    };
    // Format response
    const format = ({data}: any): Meteorological => data.meteorological;

    // Make request
    return new Http(token)
      .post(incoming)
      .then(response => resolve(format(response.data)))
      .catch(e => {
        Logger.log('GraphQL -> Resolver -> Meteorological -> Fetch: ', e);
        reject(e);
      });
  });
