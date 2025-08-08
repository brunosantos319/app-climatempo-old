/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import Http from '~/lib/Http';
import Logger from '~/lib/Logger';
import type {Locale, Coordinates} from '../../_type';

export default ({
  latitude,
  longitude,
  token,
}: Coordinates): Promise<Locale | Error> =>
  new Promise((resolve, reject) => {
    const incoming = {
      query: `
          query {
            geo: getGeoCodingReverse(latitude: ${latitude}, longitude: ${longitude}) {
              id
              uf
              region
              city
              name
            }
          }
      `,
    };

    // Format response
    const format = ({data}) => data.geo;

    // Make request
    return new Http(token)
      .post(incoming)
      .then(response => resolve(format(response.data)))
      .catch(e => {
        Logger.log('GraphQL -> Resolver -> Coordinates -> Geocoding: ', e);
        reject(e);
      });
  });
