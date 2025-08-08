/**
 * @author Raquel Santiago <raquel.santiago@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */

import {Platform} from 'react-native';
import {check, PERMISSIONS, RESULTS} from 'react-native-permissions';

export default (): Promisse<boolean> => {
  return new Promise((resolve, reject) => {
    const version = Platform.Version;
    if (Platform.OS === 'ios' && version >= 14) {
      return check(
        Platform.select({ios: PERMISSIONS.IOS.APP_TRACKING_TRANSPARENCY}),
      )
        .then(result => {
          switch (result) {
            case RESULTS.UNAVAILABLE:
              resolve(false);
              break;
            case RESULTS.DENIED:
              resolve(false);
              break;
            case RESULTS.LIMITED:
              resolve(false);
              break;
            case RESULTS.GRANTED:
              resolve(true);
              break;
            case RESULTS.BLOCKED:
              resolve(false);
              break;
          }
        })
        .catch(error => {
          console.log('Lib -> Permissions -> Tracking:', error);
        });
    } else {
      resolve(true);
    }
  });
};
