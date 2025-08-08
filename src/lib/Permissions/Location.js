/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import {Platform} from 'react-native';
import {request, PERMISSIONS, RESULTS} from 'react-native-permissions';

import Logger from '~/lib/Logger';
import type {Message} from './_type';

export default (message?: Message): Promise<boolean> => {
  return new Promise((resolve, reject) => {
    return request(
      Platform.select({
        android: PERMISSIONS.ANDROID.ACCESS_BACKGROUND_LOCATION,
        ios: PERMISSIONS.IOS.LOCATION_WHEN_IN_USE,
      }),
      message,
    )
      .then(result => {
        switch (result) {
          case RESULTS.UNAVAILABLE: {
            resolve(false);
            break;
          }

          case RESULTS.DENIED: {
            resolve(false);
            break;
          }

          case RESULTS.GRANTED: {
            resolve(true);
            break;
          }

          case RESULTS.BLOCKED: {
            resolve(false);
            break;
          }
        }
      })
      .catch(error => {
        Logger.log('Lib -> Permissions -> Location:', error);
        reject(false);
      });
  });
};
