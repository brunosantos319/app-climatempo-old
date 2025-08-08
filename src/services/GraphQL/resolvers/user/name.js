/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import Http from '~/lib/Http';
import Logger from '~/lib/Logger';
import type {User} from '../../_type';

// $FlowFixMe
export default ({name, token}: User): Promise<User | Error> =>
  new Promise((resolve, reject) => {
    const incoming = {
      query: `
          mutation {
            user: editProfile(input: {
              name: "${name}"
            }) {
              id: _id
              name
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
        Logger.log('GraphQL -> Resolver -> User -> Name: ', e);
        reject(e);
      });
  });
