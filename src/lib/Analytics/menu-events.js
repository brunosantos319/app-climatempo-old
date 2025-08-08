/**
 * @author Bruno Oliveira <bruno.oliveira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */

import {Platform} from 'react-native';
import analytics from '@react-native-firebase/analytics';
import dayjs from 'dayjs';
import Logger from '~/lib/Logger';

export default class MenuEvents {
  // click hamburguer menu
  static HamburgerMenu(): void {
    (async () => {
      try {
        await analytics().logEvent('CLICK_HAMBURGUER_OPEN_SIDE_MENU', {
          date: dayjs().format('DD-MM-YYYY HH:mm:ss'),
          user_device_os: Platform.OS,
        });
      } catch (e) {
        Logger.log('Lib -> Analytics -> HamburgerMenu', e);
      }
    })();
  }

  // click hamburguer menu
  static ArrowCloseMenu(): void {
    (async () => {
      try {
        await analytics().logEvent('CLICK_ARROW_CLOSING_MENU', {
          date: dayjs().format('DD-MM-YYYY HH:mm:ss'),
          user_device_os: Platform.OS,
        });
      } catch (e) {
        Logger.log('Lib -> Analytics -> ArrowCloseMenu', e);
      }
    })();
  }

  // click login on menu
  static LoginOnMenu(): void {
    (async () => {
      try {
        await analytics().logEvent('CLICK_BUTTON_LOGIN_INSIDE_SIDE_MENU', {
          date: dayjs().format('DD-MM-YYYY HH:mm:ss'),
          user_device_os: Platform.OS,
        });
      } catch (e) {
        Logger.log('Lib -> Analytics -> LoginOnMenu', e);
      }
    })();
  }

  // click logout on menu
  static LogoutOnMenu(): void {
    (async () => {
      try {
        await analytics().logEvent('CLICK_BUTTON_LOGOUT_INSIDE_SIDE_MENU', {
          date: dayjs().format('DD-MM-YYYY HH:mm:ss'),
          user_device_os: Platform.OS,
        });
      } catch (e) {
        Logger.log('Lib -> Analytics -> LogoutOnMenu', e);
      }
    })();
  }

  // Event click on change data about user
  static EventAbout(): void {
    (async () => {
      try {
        await analytics().logEvent('CLICK_CHANGE_REGISTRATION_DATA_SETTINGS', {
          date: dayjs().format('DD-MM-YYYY HH:mm:ss'),
          user_device_os: Platform.OS,
        });
      } catch (e) {
        Logger.log('Lib -> Analytics -> EventAbout', e);
      }
    })();
  }

  // Event click suggestions on menu
  static EventSuggestions(): void {
    (async () => {
      try {
        await analytics().logEvent('CLICK_SUGGESTIONS_SETTINGS_SCREEN', {
          date: dayjs().format('DD-MM-YYYY HH:mm:ss'),
          user_device_os: Platform.OS,
        });
      } catch (e) {
        Logger.log('Lib -> Analytics -> EventSuggestions', e);
      }
    })();
  }

  // Event click flooding on menu
  static EventFlooding(): void {
    (async () => {
      try {
        await analytics().logEvent('LINK_LP_PEDAGUA', {
          date: dayjs().format('DD-MM-YYYY HH:mm:ss'),
          user_device_os: Platform.OS,
        });
      } catch (e) {
        Logger.log('Lib -> Analytics -> EventFlooding', e);
      }
    })();
  }

  //  Event click on terms and condition menu
  static EventTerms(): void {
    (async () => {
      try {
        await analytics().logEvent('CLICK_TERMS_OF_USE_SETTINGS_SCREEN', {
          date: dayjs().format('DD-MM-YYYY HH:mm:ss'),
          user_device_os: Platform.OS,
        });
      } catch (e) {
        Logger.log('Lib -> Analytics -> EventTerms', e);
      }
    })();
  }

  //  Podcasts menu click
  static EventPodcasts(): void {
    (async () => {
      try {
        await analytics().logEvent('CLICK_PODCASTS_WEBVIEW', {
          date: dayjs().format('DD-MM-YYYY HH:mm:ss'),
          user_device_os: Platform.OS,
        });
      } catch (e) {
        Logger.log('Lib -> Analytics -> EventPodcasts', e);
      }
    })();
  }

  // Event click to open config on menu
  static EventOpenConfig(): void {
    (async () => {
      try {
        await analytics().logEvent('CLICK_SETTINGS_BUTTON_SIDE_MENU', {
          date: dayjs().format('DD-MM-YYYY HH:mm:ss'),
          user_device_os: Platform.OS,
        });
      } catch (e) {
        Logger.log('Lib -> Analytics -> EventOpenConfig', e);
      }
    })();
  }

  // Event click to open favorites
  static EventFavorites(): void {
    (async () => {
      try {
        await analytics().logEvent('CLICK_FAVORITE_PLACES_BUTTON_SIDE_MENU', {
          date: dayjs().format('DD-MM-YYYY HH:mm:ss'),
          user_device_os: Platform.OS,
        });
      } catch (e) {
        Logger.log('Lib -> Analytics -> EventFavorites', e);
      }
    })();
  }

  // Event click to open maps
  static EventMaps(): void {
    (async () => {
      try {
        await analytics().logEvent('CLICK_MAPS_BUTTON_SIDE_MENU', {
          date: dayjs().format('DD-MM-YYYY HH:mm:ss'),
          user_device_os: Platform.OS,
        });
      } catch (e) {
        Logger.log('Lib -> Analytics -> EventMaps', e);
      }
    })();
  }

  // Event click to open vote on store
  static EventVote(): void {
    (async () => {
      try {
        await analytics().logEvent('CLICK_RATE_BUTTON_SIDE_MENU', {
          date: dayjs().format('DD-MM-YYYY HH:mm:ss'),
          user_device_os: Platform.OS,
        });
      } catch (e) {
        Logger.log('Lib -> Analytics -> EventVote', e);
      }
    })();
  }

  // Event click arrow to back - ok
  static ArrowBackBar(): void {
    (async () => {
      try {
        await analytics().logEvent('CLICK_BACK_ARROW_GLOBAL', {
          date: dayjs().format('DD-MM-YYYY HH:mm:ss'),
          user_device_os: Platform.OS,
        });
      } catch (e) {
        Logger.log('Lib -> Analytics -> ArrowBackBar', e);
      }
    })();
  }
}
