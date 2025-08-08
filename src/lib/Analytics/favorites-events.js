/**
 * @author Bruno Oliveira <bruno.oliveira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */

import {Platform} from 'react-native';
import analytics from '@react-native-firebase/analytics';
import dayjs from 'dayjs';
import Logger from '~/lib/Logger';

export default class FavoritesEvents {
  // Event click edit favorites
  static EditFavorites(): void {
    (async () => {
      try {
        await analytics().logEvent('CLICK_EDIT_BUTTON_FAVORITE_LOCATIONS', {
          date: dayjs().format('DD-MM-YYYY HH:mm:ss'),
          user_device_os: Platform.OS,
        });
      } catch (e) {
        Logger.log('Lib -> Analytics -> EditFavorites', e);
      }
    })();
  }

  // Event click to conclude favorites
  static ConcludeFavorites(): void {
    (async () => {
      try {
        await analytics().logEvent('CLICK_SAVE_BUTTON_FAVORITE_LOCATIONS', {
          date: dayjs().format('DD-MM-YYYY HH:mm:ss'),
          user_device_os: Platform.OS,
        });
      } catch (e) {
        Logger.log('Lib -> Analytics -> ConcludeFavorites', e);
      }
    })();
  }

  // Event click to add favorites
  static AddFavorites(): void {
    (async () => {
      try {
        await analytics().logEvent('ADD_FAVORITE_LOCATION_BUTTON', {
          date: dayjs().format('DD-MM-YYYY HH:mm:ss'),
          user_device_os: Platform.OS,
        });
      } catch (e) {
        Logger.log('Lib -> Analytics -> AddFavorites', e);
      }
    })();
  }

  // Event click to remove favorites
  static RemoveFavorites(): void {
    (async () => {
      try {
        await analytics().logEvent('REMOVE_FAVORITE_LOCATION_BUTTON', {
          date: dayjs().format('DD-MM-YYYY HH:mm:ss'),
          user_device_os: Platform.OS,
        });
      } catch (e) {
        Logger.log('Lib -> Analytics -> RemoveFavorites', e);
      }
    })();
  }
}
