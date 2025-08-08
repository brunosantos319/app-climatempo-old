/**
 * @author Bruno oliveira <bruno.oliveira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import Http from '~/lib/Http';
import Logger from '~/lib/Logger';
import type {FindOne} from '../../_type';

export default ({localeId, token}: FindOne): Promise<any> =>
  new Promise((resolve, reject) => {
    const incoming = {
      query: `
        mutation {
          cities: addFavoriteLocale(input: { localeId: ${String(localeId)} }) {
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
        Logger.log('GraphQL -> Resolver -> Locales -> Set: ', e);
        reject(e);
      });
  });
