/**
 * @author Bruno oliveira <bruno.oliveira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import Http from '~/lib/Http';
import Logger from '~/lib/Logger';
import type {Locale, FindOne} from '../../_type';

export default async ({
  localeId,
  token,
}: FindOne): Promise<Array<Locale> | Error> =>
  new Promise((resolve, reject) => {
    const incoming = {
      query: `
        mutation {
          cities: removeFavoriteLocale(input: { localeId: ${String(
            localeId,
          )} }) {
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
        Logger.log('GraphQL -> Resolver -> Locales -> Remove: ', e);
        reject(e);
      });
  });
