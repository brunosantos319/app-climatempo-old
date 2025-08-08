/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import Http from '~/lib/Http';
import Logger from '~/lib/Logger';
import type {Login, User} from '../../_type';

export default ({
  email,
  fcm,
  platform,
  uuid,
  password,
}: Login): Promise<User | Error> =>
  new Promise((resolve, reject) => {
    const incoming = {
      query: `
          mutation {
            user: emailLogin (input: {
              email: "${email}",
              fcm: "${fcm}",
              platform: "${platform}",
              providerPlatform: "email",
              uuid: "${uuid}",
              password: "${password}"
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
    const format = ({data}) => ({...data.user, provider: 'email'});

    // Make request
    return new Http()
      .post(incoming)
      .then(response => resolve(format(response.data)))
      .catch(e => {
        Logger.log('GraphQL -> Resolver -> User -> Login: ', e);
        reject(e);
      });
  });
