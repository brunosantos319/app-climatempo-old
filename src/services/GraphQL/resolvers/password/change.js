/**
 * @author Bruno oliveira <bruno.oliveira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import Http from '~/lib/Http';
import Logger from '~/lib/Logger';
import type {Pass, User} from '../../_type';

export default ({
  oldPass,
  newPass,
  repeatPass,
  token,
}: Pass): Promise<User | Error> =>
  new Promise((resolve, reject) => {
    const incoming = {
      query: `
          mutation {
            user: editPassword(input: {
              oldPass: "${oldPass}",
              newPass: "${newPass}",
              repeatPass: "${repeatPass}"
            }) {
              id: _id
            }
      }
        `,
    };

    // Format response
    const format = ({data}: any): User => Object.freeze(data.user);

    // Make request
    return new Http(token)
      .post(incoming)
      .then(response => resolve(format(response.data)))
      .catch(e => {
        Logger.log('GraphQL -> Resolver -> Password -> Change: ', e);
        reject(e);
      });
  });
