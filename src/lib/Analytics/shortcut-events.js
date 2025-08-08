/**
 * @author Bruno Oliveira <bruno.oliveira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */

import {Platform} from 'react-native';
import analytics from '@react-native-firebase/analytics';
import dayjs from 'dayjs';
import Logger from '~/lib/Logger';

export default class ShortcutEvents {
  // click open shortcuts
  static TrackOpenShortcut(): void {
    (async () => {
      try {
        await analytics().logEvent('CLICK_ON_OPEN_SHORTCUTS_MAP_LAYERS', {
          date: dayjs().format('DD-MM-YYYY HH:mm:ss'),
          user_device_os: Platform.OS,
        });
      } catch (e) {
        Logger.log('Lib -> Analytics -> TrackOpenShortcut', e);
      }
    })();
  }

  // click edit shortcuts
  static TrackEditShortcut(): void {
    (async () => {
      try {
        await analytics().logEvent('CLICK_BUTTON_EDIT_SHORTCUTS_MAP_LAYERS', {
          date: dayjs().format('DD-MM-YYYY HH:mm:ss'),
          user_device_os: Platform.OS,
        });
      } catch (e) {
        Logger.log('Lib -> Analytics -> TrackEditShortcut', e);
      }
    })();
  }

  // click conclude shortcuts
  static TrackConcludeShortcut(): void {
    (async () => {
      try {
        await analytics().logEvent('CLICK_ON_CONCLUDE_SHORTCUTS_MAP_LAYERS', {
          date: dayjs().format('DD-MM-YYYY HH:mm:ss'),
          user_device_os: Platform.OS,
        });
      } catch (e) {
        Logger.log('Lib -> Analytics -> TrackConcludeShortcut', e);
      }
    })();
  }

  // click on layer in shortcuts
  static TrackShortcut(item: string): void {
    let parameter;
    (async () => {
      switch (item) {
        case '#forecast:temperature': {
          parameter = 'CLICK_ON_SHORTCUTS_BUTTON_TEMPERATURE';
          break;
        }

        case '#forecast:rain': {
          parameter = 'CLICK_ON_SHORTCUTS_BUTTON_RAIN';
          break;
        }

        case '#forecast:wind': {
          parameter = 'CLICK_ON_SHORTCUTS_BUTTON_WIND';
          break;
        }

        case '#forecast:humidity': {
          parameter = 'CLICK_ON_SHORTCUTS_BUTTON_HUMIDITY';
          break;
        }

        case '#forecast:pressure': {
          parameter = 'CLICK_ON_SHORTCUTS_BUTTON_PRESSURE';
          break;
        }

        case '#weatherNow': {
          parameter = 'CLICK_ON_SHORTCUTS_BUTTON_SATELLITE';
          break;
        }
      }

      try {
        await analytics().logEvent(`${parameter}`, {
          date: dayjs().format('DD-MM-YYYY HH:mm:ss'),
          user_device_os: Platform.OS,
        });
      } catch (e) {
        Logger.log('Lib -> Analytics -> Shortcut', e);
      }
    })();
  }

  // add some layer on shortcuts
  static AddItemOnShortcut(item: string): void {
    let parameter;
    (async () => {
      switch (item) {
        case '#forecast:temperature': {
          parameter = 'ADD_TEMPERATURE_SHORTCUT_MAP_LAYERS';
          break;
        }

        case '#forecast:rain': {
          parameter = 'ADD_RAIN_SHORTCUT_MAP_LAYERS';
          break;
        }

        case '#forecast:wind': {
          parameter = 'ADD_WIND_SHORTCUT_MAP_LAYERS';
          break;
        }

        case '#forecast:humidity': {
          parameter = 'ADD_HUMIDITY_SHORTCUT_MAP_LAYERS';
          break;
        }

        case '#forecast:pressure': {
          parameter = 'ADD_PRESSURE_SHORTCUT_MAP_LAYERS';
          break;
        }

        case '#weatherNow': {
          parameter = 'ADD_SATELLITE_SHORTCUT_MAP_LAYERS';
          break;
        }
      }

      try {
        await analytics().logEvent(`${parameter}`, {
          date: dayjs().format('DD-MM-YYYY HH:mm:ss'),
          user_device_os: Platform.OS,
        });
      } catch (e) {
        Logger.log('Lib -> Analytics -> AddItemOnShortcut', e);
      }
    })();
  }

  // remove some layer on shortcuts
  static RemoveItemOnShortcut(item: string): void {
    let parameter;
    (async () => {
      switch (item) {
        case '#forecast:temperature': {
          parameter = 'REMOVE_TEMPERATURE_SHORTCUT_MAP_LAYERS';
          break;
        }

        case '#forecast:rain': {
          parameter = 'REMOVE_RAIN_SHORTCUT_MAP_LAYERS';
          break;
        }

        case '#forecast:wind': {
          parameter = 'REMOVE_WIND_SHORTCUT_MAP_LAYERS';
          break;
        }

        case '#forecast:humidity': {
          parameter = 'REMOVE_HUMIDITY_SHORTCUT_MAP_LAYERS';
          break;
        }

        case '#forecast:pressure': {
          parameter = 'REMOVE_PRESSURE_SHORTCUT_MAP_LAYERS';
          break;
        }

        case '#weatherNow': {
          parameter = 'REMOVE_SATELLITE_SHORTCUT_MAP_LAYERS';
          break;
        }
      }

      try {
        await analytics().logEvent(`${parameter}`, {
          date: dayjs().format('DD-MM-YYYY HH:mm:ss'),
          user_device_os: Platform.OS,
        });
      } catch (e) {
        Logger.log('Lib -> Analytics -> RemoveItemOnShortcut', e);
      }
    })();
  }
}
