/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import Http from '~/lib/Http';
import Logger from '~/lib/Logger';
import type {User, Moon} from '../../_type';

export default ({token}: User): Promise<Moon | null | Error> =>
  new Promise((resolve, reject) => {
    const incoming = {
      query: `
          query {
            moon: getMoonStages(localeIds: [5959]) {
              full
              waning
              new
              growing
            }
          }
      `,
    };

    // Format response
    const format = ({data}) => {
      if (data && data.moon && Array.isArray(data.moon) && data.moon.length) {
        return data.moon[0];
      }

      return null;
    };

    // Make request
    return new Http(token)
      .post(incoming)
      .then(response => resolve(format(response.data)))
      .catch(e => {
        Logger.log('GraphQL -> Resolver -> Moon -> Stages: ', e);
        reject(e);
      });
  });
