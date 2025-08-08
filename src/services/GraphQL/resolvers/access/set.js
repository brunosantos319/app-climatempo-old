/**
 * @author Bruno oliveira <bruno.oliveira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import Http from '~/lib/Http';
import Logger from '~/lib/Logger';
import type {Access} from '../../_type';

export default ({token}: Access): Promise<Access | Error> =>
  new Promise((resolve, reject) => {
    const incoming = {
      query: `
          mutation {
            accessed: addAccessedBy(input: {
                platform: "app-principal"
            })
          }
        `,
    };
    // Format response
    const format = ({data}) => data;

    // Make request
    return new Http(token)
      .post(incoming)
      .then(response => resolve(format(response.data)))
      .catch(e => {
        Logger.log('GraphQL -> Resolver -> Access: ', e);
        reject(e);
      });
  });
