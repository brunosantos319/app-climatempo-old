/**
 * @author Bruno Oliveira <bruno.oliveira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */

import {Platform} from 'react-native';
import analytics from '@react-native-firebase/analytics';
import dayjs from 'dayjs';
import Logger from '~/lib/Logger';

export default class IndexEvents {
  // Click on link of terms and condition
  static TermsAndCondition(): void {
    (async () => {
      try {
        await analytics().logEvent('CLICK_TERMS_AND_CONDITIONS_LOGIN_SCREEN', {
          date: dayjs().format('DD-MM-YYYY HH:mm:ss'),
          user_device_os: Platform.OS,
        });
      } catch (e) {
        Logger.log('Lib -> Analytics -> TermsAndCondition', e);
      }
    })();
  }

  // Click on create account
  static CreateAccount(): void {
    (async () => {
      try {
        await analytics().logEvent('CLICK_CREATE_ACCOUNT_BUTTON_LOGIN_SCREEN', {
          date: dayjs().format('DD-MM-YYYY HH:mm:ss'),
          user_device_os: Platform.OS,
        });
      } catch (e) {
        Logger.log('Lib -> Analytics -> CreateAccount', e);
      }
    })();
  }

  // Click on login with e-mail
  static PressLogin(): void {
    (async () => {
      try {
        await analytics().logEvent('CLICK_BUTTON_LOGIN_ON_LOGIN_SCREEN', {
          date: dayjs().format('DD-MM-YYYY HH:mm:ss'),
          user_device_os: Platform.OS,
        });
      } catch (e) {
        Logger.log('Lib -> Analytics -> PressLogin', e);
      }
    })();
  }

  // Click on login with facebook
  static LoginFacebook(): void {
    (async () => {
      try {
        await analytics().logEvent('CLICK_BUTTON_LOGIN_FACEBOOK_LOGIN_SCREEN', {
          date: dayjs().format('DD-MM-YYYY HH:mm:ss'),
          user_device_os: Platform.OS,
        });
      } catch (e) {
        Logger.log('Lib -> Analytics -> LoginFacebook', e);
      }
    })();
  }

  // Click on login with google
  static LoginGoogle(): void {
    (async () => {
      try {
        await analytics().logEvent('CLICK_BUTTON_LOGIN_GMAIL_LOGIN_SCREEN', {
          date: dayjs().format('DD-MM-YYYY HH:mm:ss'),
          user_device_os: Platform.OS,
        });
      } catch (e) {
        Logger.log('Lib -> Analytics -> LoginGoogle', e);
      }
    })();
  }

  // Click on login with apple
  static LoginApple(): void {
    (async () => {
      try {
        await analytics().logEvent('CLICK_BUTTON_LOGIN_APPLE_LOGIN_SCREEN', {
          date: dayjs().format('DD-MM-YYYY HH:mm:ss'),
          user_device_os: Platform.OS,
        });
      } catch (e) {
        Logger.log('Lib -> Analytics -> LoginApple', e);
      }
    })();
  }

  // Click on create account inside login with e-mail screen
  static CreateAccountInsideLogin(): void {
    (async () => {
      try {
        await analytics().logEvent('CLICK_BUTTON_LOGIN_CREATE_ACCOUNT_SCREEN', {
          date: dayjs().format('DD-MM-YYYY HH:mm:ss'),
          user_device_os: Platform.OS,
        });
      } catch (e) {
        Logger.log('Lib -> Analytics -> CreateAccountInsideLogin', e);
      }
    })();
  }
}
