/**
 * @author Bruno Oliveira <bruno.oliveira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import Http from '~/lib/Http';
import Logger from '~/lib/Logger';
import type {User} from '../../_type';

// $FlowFixMe
export default ({token}: User): Promise<User | Error> =>
  new Promise((resolve, reject) => {
    const incoming = {
      query: `
        query {
          user: getUser{
            name
            children
            email
            gender
            birthday
            maritalStatus
            children
            formation {
              name
              code
            }
            profession {
              name
              code
            }
            city {
              name
              uf
              localeId
            }
            phone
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
        Logger.log('GraphQL -> Resolver -> Infos -> Fetch: ', e);
        reject(e);
      });
  });
