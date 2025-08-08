/**
 * @author Fábio Pereira <fabio.pereira.gti@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */

import {getUniqueId} from 'react-native-device-info';
import analytics from '@react-native-firebase/analytics';

import MenuEvents from './menu-events';
import ShortcutEvents from './shortcut-events';
import TabsEvents from './tabs-events';
import IndexEvents from './index-events';
import FavoritesEvents from './favorites-events';
import UserEvents from './user-events';
import ReportsEvents from './reports-events';

import type {AnalyticsTrackerData} from './_type';
import Logger from '~/lib/Logger';
import TrackingPermission from '../Permissions/Tracking';

class Analytics {
  static Screens: Object = {
    ACCOUNT_CONFIG: 'ACCOUNT_CONFIG_SCREEN',
    ALERTS: 'ALERTS_SCREEN',
    CONFIG: 'CONFIG_SCREEN',
    CREATE_ACCOUNT: 'CREATE_ACCOUNT_SCREEN',
    DELETE_ACCOUNT: 'DELETE_ACCOUNT_SCREEN',
    DELETE_FAVORITES: 'DELETE_FAVORITES_SCREEN',
    EMAIL_LOGIN: 'EMAIL_LOGIN_SCREEN',
    EMULATOR: 'EMULATOR_SCREEN',
    EVENT_BUTTON_ACTION_HOME: 'EVENT_BUTTON_ACTION_HOME',
    FAVORITE_LOCALES: 'FAVORITE_LOCALES_SCREEN',
    FIFTEEN_DAYS: 'FIFTEEN_DAYS_SCREEN',
    FIND: 'FIND_FAVORITE_LOCALE_SCREEN',
    HEALTH: 'HEALTH_SCREEN',
    HOME: 'HOME_SCREEN',
    INDEX: 'INDEX_SCREEN',
    INTRO: 'INTRO_SCREEN',
    LIGHTNING: 'LIGHTNING_SCREEN',
    LIGHTNING_SHARE_BUTTON: 'LIGHTNING_SHARE_BUTTON',
    LOADING: 'LOADING_SCREEN',
    LOGIN: 'LOGIN_SCREEN',
    MAPS_SATELLITE: 'MAPS_SATELLITE_SCREEN',
    MORE_INFO: 'MORE_INFO_SCREEN',
    NOW: 'NOW_SCREEN',
    PERSONALIZER: 'USER_DATA_SCREEN',
    PODCASTS: 'PODCASTS',
    PREFERENCES: 'PREFERENCES_SCREEN',
    PREMIUM: 'USER_DATA_SCREEN',
    PROFILE: 'PROFILE_SCREEN',
    RADAR: 'RADAR_SCREEN',
    RECOVER_PASSWORD: 'RECOVER_PASSWORD_SCREEN',
    REPORT_RAIN: 'REPORT_RAIN_SCREEN',
    RESEND_CODE: 'RESEND_CODE_SCREEN',
    SEARCH_LOCATION: 'SEARCH_LOCATION_SCREEN',
    SUGGESTION: 'SUGGESTION_SCREEN',
    TERMS: 'TERMS_SCREEN',
    TODAY: 'TODAY_SCREEN',
    USER_DATA: 'USER_DATA_SCREEN',
  };

  /**
   * Tracker user screen
   * @param args
   */
  static async tracker(args: AnalyticsTrackerData): void {
    const isAcceptedTracking = await TrackingPermission();
    const {view} = args;
    const userId =
      isAcceptedTracking && args.user.activated ? args.user.id : '';
    const uuid = isAcceptedTracking ? getUniqueId() : '';
    const userSegments = args.segments ? args.segments : {};

    (async () => {
      try {
        await analytics().setAnalyticsCollectionEnabled(true);
        await analytics().setUserId(userId);
        await analytics().setUserProperty('userid', userId);
        await analytics().setUserProperty('uuid', uuid);
        await analytics().logScreenView({
          screen_class: view,
          screen_name: view,
        });
        await analytics().logEvent('screen_view_custom', {
          name: view,
          ...userSegments,
        });
      } catch (e) {
        Logger.log('Lib -> Analytics -> tracker:', e);
      }
    })();
  }

  /**
   * Add custom properties
   * @param key
   * @param value
   */
  static async setUserProperty(key: string, value: string, user: Object): void {
    const isAcceptedTracking = await TrackingPermission();
    const userId = isAcceptedTracking && user.activated ? user.id : '';

    (async () => {
      try {
        await analytics().setAnalyticsCollectionEnabled(true);
        await analytics().setUserId(userId);
        await analytics().setUserProperty(key, value);
      } catch (e) {
        Logger.log('Lib -> Analytics -> setUserProperty:', e);
      }
    })();
  }
}

export default Analytics;
export {
  FavoritesEvents,
  IndexEvents,
  MenuEvents,
  ReportsEvents,
  ShortcutEvents,
  TabsEvents,
  UserEvents,
};
