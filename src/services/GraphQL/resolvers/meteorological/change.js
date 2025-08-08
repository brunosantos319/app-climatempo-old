/**
 * @author Bruno oliveira <bruno.oliveira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import Http from '~/lib/Http';
import Logger from '~/lib/Logger';
import type {Meteorological} from '../../_type';

export default ({
  chill,
  heat,
  rain,
  token,
}: Meteorological): Promise<Meteorological | Error> =>
  new Promise((resolve, reject) => {
    const incoming = {
      query: `
          mutation {
            meteorological: editWeatherPreferences(input: {
              chill: ${chill},
              heat: ${heat},
              rain: ${rain}
            }) {
              weatherPreferences {
                chill
                heat
                rain
              }
            }
        }
        `,
    };
    // Format response
    const format = ({data}: any): Meteorological =>
      data.meteorological.weatherPreferences;

    // Make request
    return new Http(token)
      .post(incoming)
      .then(response => resolve(format(response.data)))
      .catch(e => {
        Logger.log('GraphQL -> Resolver -> Meteorological -> Change: ', e);
        reject(e);
      });
  });
