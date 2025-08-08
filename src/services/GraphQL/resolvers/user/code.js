/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import Http from '~/lib/Http';
import Logger from '~/lib/Logger';
import type {User} from '../../_type';

// $FlowFixMe
export default ({email}: User): Promise<User | Error> =>
  new Promise((resolve, reject) => {
    const incoming = {
      query: `
          query {
            user: resendEmailActivationAccount(email: "${email}") {
              accepted
            }
          }
      `,
    };

    // Format response
    const format = ({data}) => data.user;

    // Make request
    return new Http()
      .post(incoming)
      .then(response => resolve(format(response.data)))
      .catch(e => {
        Logger.log('GraphQL -> Resolver -> User -> Code: ', e);
        reject(e);
      });
  });
