/**
 * @author Fábio Pereira <fabio.pereira.gti@gmail.com>
 * @copyright Climatempo
 * @flow
 */
import {appleAuth} from '@invertase/react-native-apple-authentication';
import Logger from '~/lib/Logger';

export default class Apple {
  // Make Apple Login
  static async login(): Promise<any> {
    try {
      // performs login request
      const appleAuthRequestResponse = await appleAuth.performRequest({
        requestedOperation: appleAuth.Operation.LOGIN,
        requestedScopes: [appleAuth.Scope.EMAIL, appleAuth.Scope.FULL_NAME],
      });

      // get current authentication state for user
      // /!\ This method must be tested on a real device. On the iOS simulator it always throws an error.
      const credentialState = await appleAuth.getCredentialStateForUser(
        appleAuthRequestResponse.user,
      );

      // use credentialState response to ensure the user is authenticated
      if (credentialState === appleAuth.State.AUTHORIZED) {
        // user is authenticated
        return {
          audience: 'br.com.mobmidia.climatempo',
          providerPlatform: 'apple',
          token: appleAuthRequestResponse.identityToken,
          userId: appleAuthRequestResponse.user,
        };
      }

      return null;
    } catch (e) {
      Logger.log('Lib -> Apple -> Login: ', e);
      return null;
    }
  }
}
