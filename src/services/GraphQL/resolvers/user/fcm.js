/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import Http from '~/lib/Http';
import Logger from '~/lib/Logger';
import type {User} from '../../_type';

// $FlowFixMe
export default ({fcm, uuid, token}: User): Promise<User | Error> =>
  new Promise((resolve, reject) => {
    const incoming = {
      query: `
          mutation {
            user: updateFCM(input: {
              fcm: "${fcm}"
              uuid: "${uuid}"
            }) {
              id: _id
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
        Logger.log('GraphQL -> Resolver -> User -> FCM: ', e);
        reject(e);
      });
  });
