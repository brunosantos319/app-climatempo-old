/**
 * @author Fábio Pereira <fabio.pereira.gti@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import {Platform} from 'react-native';
import Device from 'react-native-device-info';
import messaging from '@react-native-firebase/messaging';
import PushNotificationIOS from '@react-native-community/push-notification-ios';
import Logger from '~/lib/Logger';

class Messaging {
  /**
   * Get fcm mobile token
   */
  static async getToken(): Promise<string | null> {
    return new Promise(async (resolve: function) => {
      try {
        if (Platform.OS === 'ios' && Device.isEmulatorSync()) {
          return resolve(`${new Date().getTime()}`);
        }

        if (Platform.OS === 'android') {
          const token = await messaging().getToken();
          return resolve(token);
        }

        await messaging().registerDeviceForRemoteMessages();
        await messaging().requestPermission();
        const token = await messaging().getToken();

        PushNotificationIOS.checkPermissions(async (permissions: any) => {
          if (!permissions.alert || !permissions.badge || !permissions.sound) {
            await PushNotificationIOS.requestPermissions();
          }
          return resolve(token);
        });
      } catch (e) {
        Logger.log('Lib -> Messaging -> getToken:', e);

        resolve(null);
      }
    });
  }
}

export default Messaging;
