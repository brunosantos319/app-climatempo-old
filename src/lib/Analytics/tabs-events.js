/**
 * @author Bruno Oliveira <bruno.oliveira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */

import {Platform} from 'react-native';
import analytics from '@react-native-firebase/analytics';
import dayjs from 'dayjs';
import Logger from '~/lib/Logger';

export default class TabsEvents {
  // Change list view Fifteen days
  static ChangeListViewFifteenDays(): void {
    (async () => {
      try {
        await analytics().logEvent('CLICK_BUTTON_CHANGE_FIFTEEN_GRID', {
          date: dayjs().format('DD-MM-YYYY HH:mm:ss'),
          user_device_os: Platform.OS,
        });
      } catch (e) {
        Logger.log('Lib -> Analytics -> ChangeListViewFifteenDays', e);
      }
    })();
  }

  // open accordion fifteen days
  static FifteenDays(index: number, isActive: boolean): void {
    let parameter;
    (async () => {
      switch (index) {
        case 0: {
          if (isActive) {
            parameter = 'FIFTEEN_DAYS_TAB_DETAILS_DAY_1';
          } else {
            null;
          }
          break;
        }

        case 1: {
          if (isActive) {
            parameter = 'FIFTEEN_DAYS_TAB_DETAILS_DAY_2';
          } else {
            null;
          }
          break;
        }

        case 2: {
          if (isActive) {
            parameter = 'FIFTEEN_DAYS_TAB_DETAILS_DAY_3';
          } else {
            null;
          }
          break;
        }

        case 3: {
          if (isActive) {
            parameter = 'FIFTEEN_DAYS_TAB_DETAILS_DAY_4';
          } else {
            null;
          }
          break;
        }

        case 4: {
          if (isActive) {
            parameter = 'FIFTEEN_DAYS_TAB_DETAILS_DAY_5';
          } else {
            null;
          }
          break;
        }

        case 5: {
          if (isActive) {
            parameter = 'FIFTEEN_DAYS_TAB_DETAILS_DAY_6';
          } else {
            null;
          }
          break;
        }

        case 6: {
          if (isActive) {
            parameter = 'FIFTEEN_DAYS_TAB_DETAILS_DAY_7';
          } else {
            null;
          }
          break;
        }

        case 7: {
          if (isActive) {
            parameter = 'FIFTEEN_DAYS_TAB_DETAILS_DAY_8';
          } else {
            null;
          }
          break;
        }

        case 8: {
          if (isActive) {
            parameter = 'FIFTEEN_DAYS_TAB_DETAILS_DAY_9';
          } else {
            null;
          }
          break;
        }

        case 9: {
          if (isActive) {
            parameter = 'FIFTEEN_DAYS_TAB_DETAILS_DAY_10';
          } else {
            null;
          }
          break;
        }

        case 10: {
          if (isActive) {
            parameter = 'FIFTEEN_DAYS_TAB_DETAILS_DAY_11';
          } else {
            null;
          }
          break;
        }

        case 11: {
          if (isActive) {
            parameter = 'FIFTEEN_DAYS_TAB_DETAILS_DAY_12';
          } else {
            null;
          }
          break;
        }

        case 12: {
          if (isActive) {
            parameter = 'FIFTEEN_DAYS_TAB_DETAILS_DAY_13';
          } else {
            null;
          }
          break;
        }

        case 13: {
          if (isActive) {
            parameter = 'FIFTEEN_DAYS_TAB_DETAILS_DAY_14';
          } else {
            null;
          }
          break;
        }

        case 14: {
          if (isActive) {
            parameter = 'FIFTEEN_DAYS_TAB_DETAILS_DAY_15';
          } else {
            null;
          }
          break;
        }
      }

      try {
        await analytics().logEvent(`${parameter}`, {
          date: dayjs().format('DD-MM-YYYY HH:mm:ss'),
          user_device_os: Platform.OS,
        });
      } catch (e) {
        Logger.log('Lib -> Analytics -> FifteenDays', e);
      }
    })();
  }

  // Click on hout to hour
  static TrackHourToHour(): void {
    (async () => {
      try {
        await analytics().logEvent('CLICK_SHOW_DETAILS_HOURLY_BUTTON_TODAY', {
          date: dayjs().format('DD-MM-YYYY HH:mm:ss'),
          user_device_os: Platform.OS,
        });
      } catch (e) {
        Logger.log('Lib -> Analytics -> TrackHourToHour', e);
      }
    })();
  }

  // Click on arrow to back today details
  static TrackBackHourToHour(): void {
    (async () => {
      try {
        await analytics().logEvent('CLICK_BACK_ARROW_ON_DETAILS_HOURLY_TODAY', {
          date: dayjs().format('DD-MM-YYYY HH:mm:ss'),
          user_device_os: Platform.OS,
        });
      } catch (e) {
        Logger.log('Lib -> Analytics -> TrackBackHourToHour', e);
      }
    })();
  }

  // click event fakemap on today and new tab
  static TrackFakeMap(type: string): void {
    let parameter;
    (async () => {
      switch (type) {
        case 'today': {
          parameter = 'CLICK_EXPLORE_REGION_BUTTON_TODAY_TAB';
          break;
        }

        case 'now': {
          parameter = 'CLICK_EXPLORE_REGION_BUTTON_NOW_TAB';
          break;
        }
      }

      try {
        await analytics().logEvent(`${parameter}`, {
          date: dayjs().format('DD-MM-YYYY HH:mm:ss'),
          user_device_os: Platform.OS,
        });
      } catch (e) {
        Logger.log('Lib -> Analytics -> TrackFakeMap', e);
      }
    })();
  }
}
