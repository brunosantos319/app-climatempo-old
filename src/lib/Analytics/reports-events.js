/**
 * @author Bruno Oliveira <bruno.oliveira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */

import {Platform} from 'react-native';
import analytics from '@react-native-firebase/analytics';
import dayjs from 'dayjs';
import Logger from '~/lib/Logger';

export default class ReportEvents {
  // Event click Menu report rain
  static EventReport(): void {
    (async () => {
      try {
        await analytics().logEvent('MENU_RAIN_REPORT', {
          date: dayjs().format('DD-MM-YYYY HH:mm:ss'),
          user_device_os: Platform.OS,
        });
      } catch (e) {
        Logger.log('Lib -> Analytics -> MenuReport', e);
      }
    })();
  }

  // Event click report yes
  static ReportYes(): void {
    (async () => {
      try {
        await analytics().logEvent('BUTTON_YES_RAIN_REPORT', {
          date: dayjs().format('DD-MM-YYYY HH:mm:ss'),
          user_device_os: Platform.OS,
        });
      } catch (e) {
        Logger.log('Lib -> Analytics -> ReportYes', e);
      }
    })();
  }

  // Event click report no
  static ReportNo(): void {
    (async () => {
      try {
        await analytics().logEvent('BUTTON_NO_RAIN_REPORT', {
          date: dayjs().format('DD-MM-YYYY HH:mm:ss'),
          user_device_os: Platform.OS,
        });
      } catch (e) {
        Logger.log('Lib -> Analytics -> ReportNo', e);
      }
    })();
  }

  // Callback success
  static ReportSuccess(): void {
    (async () => {
      try {
        await analytics().logEvent('SUCCESS_RAIN_REPORT', {
          date: dayjs().format('DD-MM-YYYY HH:mm:ss'),
          user_device_os: Platform.OS,
        });
      } catch (e) {
        Logger.log('Lib -> Analytics -> ReportSuccess', e);
      }
    })();
  }

  // Event back to home
  static ReportBack(): void {
    (async () => {
      try {
        await analytics().logEvent('BACK_TO_HOME_SCREEN', {
          date: dayjs().format('DD-MM-YYYY HH:mm:ss'),
          user_device_os: Platform.OS,
        });
      } catch (e) {
        Logger.log('Lib -> Analytics -> ReportBack', e);
      }
    })();
  }
}
