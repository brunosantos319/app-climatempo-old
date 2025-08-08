/**
 * @author Bruno oliveira <bruno.oliveira@climatempo.com.br>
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
          mutation {
            user: recoverPassword(input: {
              email: "${email}",
              target: "climatempo"
            }) {
              id: _id
            }
          }
        `,
    };
    // Format response
    const format = ({data}: any): User => Object.freeze(data.user);

    // Make request
    return new Http()
      .post(incoming)
      .then(response => resolve(format(response.data)))
      .catch(e => {
        Logger.log('GraphQL -> Resolver -> Password -> Recover: ', e);
        reject(e);
      });
  });
