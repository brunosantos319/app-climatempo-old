/**
 * @author Bruno oliveira <bruno.oliveira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import Http from '~/lib/Http';
import Logger from '~/lib/Logger';
import type {Locale, Find} from '../../_type';

export default async ({token}: Find): Promise<Array<Locale> | Error> =>
  new Promise((resolve, reject) => {
    const incoming = {
      query: `
        query {
          cities: getFavoritesLocales {
            cities
          }
        }
        `,
    };
    // Format response
    const format = ({data}) => data.cities;

    // Make request
    return new Http(token)
      .post(incoming)
      .then(response => resolve(format(response.data)))
      .catch(e => {
        Logger.log('GraphQL -> Resolver -> Locales -> Get: ', e);
        reject(e);
      });
  });
