/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import Http from '~/lib/Http';
import Logger from '~/lib/Logger';
import type {Account, User} from '../../_type';

export default ({
  email,
  fcm,
  platform,
  providerPlatform,
  uuid,
  password,
  name,
  target,
}: Account): Promise<User | Error> =>
  new Promise((resolve, reject) => {
    const incoming = {
      query: `
          mutation {
            user: createUserByEmail (input: {
              email: "${email}",
              fcm: "${fcm}",
              platform: "${platform}",
              providerPlatform: "email",
              uuid: "${uuid}",
              password: "${password}",
              name: "${name}",
              target: "climatempo"
            }) {
              id: _id
              name
              token
              email
              activated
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
        Logger.log('GraphQL -> Resolver -> User -> Create: ', e);
        reject(e);
      });
  });
