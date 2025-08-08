/**
 * @author Fábio Pereira fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import Http from '~/lib/Http';
import Logger from '~/lib/Logger';
import type {Feedback} from '../../_type';

export default ({
  token,
  comment,
  messageId,
}: Feedback): Promise<boolean | Error> =>
  new Promise((resolve, reject) => {
    const incoming = {
      query: `
          mutation {
            status: saveAlertFeedback(comment: "${comment}", messageId: "${messageId}")
          }
        `,
    };
    // Format response
    const format = ({data}) => data;

    // Make request
    return new Http(token)
      .post(incoming)
      .then(response => resolve(format(response.data)))
      .catch(e => {
        Logger.log('GraphQL -> Resolver -> Alerts -> Feedback: ', e);
        reject(e);
      });
  });
