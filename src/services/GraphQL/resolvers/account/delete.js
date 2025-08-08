/**
 * @author Bruno Oliveira <bruno.oliveira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import Http from '~/lib/Http';
import Logger from '~/lib/Logger';
import type {User} from '../../_type';

export default ({token, message}: Object): Promise<User | Error> =>
  new Promise((resolve, reject) => {
    const incoming = {
      query: `
        mutation {
          sendEmailDeleteAccount(input: {
            message: "${message}"
          }){
            status
          }
        }
      `,
    };

    // Format response
    const format = ({data}) => data.user;

    // Make request
    return new Http(token)
      .post(incoming)
      .then(response => resolve(format(response.data)))
      .catch(e => {
        Logger.log('GraphQL -> Resolver -> Account -> delete: ', e);
        reject(e);
      });
  });
