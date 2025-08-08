/**
 * @author Fábio Pereira <fabio.pereira.gti@gmail.com>
 * @copyright Climatempo
 * @flow
 */
import {GoogleSignin} from '@react-native-community/google-signin';
import Logger from '~/lib/Logger';

export default class Google {
  // Config Google
  static async config(): Promise<void> {
    GoogleSignin.configure({
      offlineAccess: false,
      scopes: [],
    });

    await GoogleSignin.hasPlayServices();
  }

  // Make Google Login
  static async login(): Promise<any> {
    try {
      await Google.config();
      await GoogleSignin.signIn();
      const {accessToken} = await GoogleSignin.getTokens();

      return accessToken;
    } catch (e) {
      Logger.log('Lib -> Google -> Login: ', e);
      return null;
    }
  }

  // Make Google Logout
  static async logout(): Promise<void> {
    try {
      await Google.config();
      await GoogleSignin.signOut();
    } catch (e) {}
  }
}
