/**
 * @author Bruno oliveira <bruno.oliveira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import Http from '~/lib/Http';
import Logger from '~/lib/Logger';

export default ({token, city, answer, uf}: Object): Promise<Object | Error> =>
  new Promise((resolve, reject) => {
    const incoming = {
      query: `
          mutation {
            user: addReport(input: {
                city: "${city}",
                answer: ${answer},
                uf: "${uf}",
                type: "RAIN",
            }) {
              _id
            }
          }
        `,
    };
    // Format response
    const format = ({data}) => {
      if (data && data.user && data.user._id) {
        return {status: true};
      }

      return {status: false};
    };

    // Make request
    return new Http(token)
      .post(incoming)
      .then(response => resolve(format(response.data)))
      .catch(e => {
        Logger.log('GraphQL -> Resolver -> Access: ', e);
        reject(e);
      });
  });
