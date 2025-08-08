/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import Http from '~/lib/Http';
import Logger from '~/lib/Logger';
import type {Social, User} from '../../_type';

export default ({
  audience,
  fcm,
  platform,
  providerPlatform,
  token,
  userId,
  uuid,
}: Social): Promise<User | Error> =>
  new Promise((resolve, reject) => {
    const incoming = {
      query: `
          mutation {
            user: appleLogin (input: {
              fcm: "${fcm}",
              audience: "${audience}",
              platform: "${platform}",
              providerPlatform: "${providerPlatform}",
              uuid: "${uuid}",
              userId: "${userId}",
              userAccessToken: "${token}"
            }) {
              id: _id
              userId
              name
              token
              email
              activated
            }
          }
      `,
    };

    // Format response
    const format = ({data}) => ({...data.user, provider: 'social'});

    // Make request
    return new Http()
      .post(incoming)
      .then(response => resolve(format(response.data)))
      .catch(e => {
        Logger.log('GraphQL -> Resolver -> User-> Apple: ', e);
        reject(e);
      });
  });
