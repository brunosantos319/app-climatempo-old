/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import Http from '~/lib/Http';
import Logger from '~/lib/Logger';
import type {User} from '../../_type';

// $FlowFixMe
export default ({
  name,
  birthday,
  gender,
  maritalStatus,
  children,
  phone,
  city,
  token,
}: any): Promise<User | Error> =>
  new Promise((resolve, reject) => {
    const incoming = {
      query: `
          mutation {
            user: editUserInfo(input: {
              name: "${name}",
              birthday: "${birthday}",
              gender: "${gender}",
              maritalStatus: "${maritalStatus}",
              children: "${children}",
              phone: "${phone}",
              city: {
                uf: "${city.uf}",
                name: "${city.name}",
                localeId: ${city.localeId},
              },
              formation: {
                name: null,
                code: null
              },
              profession: {
                name: null,
                code: null
              }
          }) {
              id: _id
              email
              name
              gender
              birthday
              maritalStatus
              children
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
        Logger.log('GraphQL -> Resolver -> Infos -> Change: ', e);
        reject(e);
      });
  });
