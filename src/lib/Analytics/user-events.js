/**
 * @author Bruno Oliveira <bruno.oliveira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */

import {Platform} from 'react-native';
import analytics from '@react-native-firebase/analytics';
import dayjs from 'dayjs';
import Logger from '~/lib/Logger';

export default class UserEvents {
  // Change name profile on profile screen
  static NameProfile(): void {
    (async () => {
      try {
        await analytics().logEvent('EDIT_FIELD_HOW_YOU_WANT_TO_BE_CALLED', {
          date: dayjs().format('DD-MM-YYYY HH:mm:ss'),
          user_device_os: Platform.OS,
        });
      } catch (e) {
        Logger.log('Lib -> Analytics -> NameProfile', e);
      }
    })();
  }

  // click to add photo profile
  static AddPhotoProfileScreen(): void {
    (async () => {
      try {
        await analytics().logEvent('ADD_PHOTO_PROFILE_SCREEN', {
          date: dayjs().format('DD-MM-YYYY HH:mm:ss'),
          user_device_os: Platform.OS,
        });
      } catch (e) {
        Logger.log('Lib -> Analytics -> AddPhotoProfileScreen', e);
      }
    })();
  }

  // click to save profile screen
  static ProfileSaveButton(): void {
    (async () => {
      try {
        await analytics().logEvent('CLICK_SAVE_PROFILE_EDIT_BUTTON', {
          date: dayjs().format('DD-MM-YYYY HH:mm:ss'),
          user_device_os: Platform.OS,
        });
      } catch (e) {
        Logger.log('Lib -> Analytics -> ProfileSaveButton', e);
      }
    })();
  }

  // change meteorological options on profile
  static MeteorologicalTypes(item: string): void {
    let parameter;
    (async () => {
      switch (item) {
        case 'rain': {
          parameter = 'EDITED_METEOROLOGICAL_PREFERENCES_RAIN';
          break;
        }

        case 'chill': {
          parameter = 'EDITED_METEOROLOGICAL_PREFERENCES_COLD';
          break;
        }

        case 'heat': {
          parameter = 'EDITED_METEOROLOGICAL_PREFERENCES_HEAT';
          break;
        }
      }

      try {
        await analytics().logEvent(`${parameter}`, {
          date: dayjs().format('DD-MM-YYYY HH:mm:ss'),
          user_device_os: Platform.OS,
        });
      } catch (e) {
        Logger.log('Lib -> Analytics -> MeteorologicalTypes', e);
      }
    })();
  }

  // change users data on about screen
  static DataAboutUser(item: string): void {
    let parameter;
    (async () => {
      switch (item) {
        case 'gender': {
          parameter = 'EDIT_REGISTRATION_DATA_FIELD_GENDER';
          break;
        }

        case 'civilStatus': {
          parameter = 'EDIT_REGISTRATION_DATA_FIELD_CIVIL_STATE';
          break;
        }

        case 'children': {
          parameter = 'EDIT_REGISTRATION_DATA_FIELD_CHILDREN';
          break;
        }

        case 'state': {
          parameter = 'EDIT_REGISTRATION_DATA_FIELD_STATE';
          break;
        }

        case 'city': {
          parameter = 'EDIT_REGISTRATION_DATA_FIELD_CITY';
          break;
        }
      }

      try {
        await analytics().logEvent(`${parameter}`, {
          date: dayjs().format('DD-MM-YYYY HH:mm:ss'),
          user_device_os: Platform.OS,
        });
      } catch (e) {
        Logger.log('Lib -> Analytics -> DataAboutUser', e);
      }
    })();
  }

  // change users name on about screen
  static UserName(): void {
    (async () => {
      try {
        await analytics().logEvent('EDIT_REGISTRATION_DATA_FIELD_NAME', {
          date: dayjs().format('DD-MM-YYYY HH:mm:ss'),
          user_device_os: Platform.OS,
        });
      } catch (e) {
        Logger.log('Lib -> Analytics -> UserName', e);
      }
    })();
  }

  // change users birthday date on about screen
  static UserBirthday(): void {
    (async () => {
      try {
        await analytics().logEvent('EDIT_REGISTRATION_DATA_FIELD_BIRTHDAY', {
          date: dayjs().format('DD-MM-YYYY HH:mm:ss'),
          user_device_os: Platform.OS,
        });
      } catch (e) {
        Logger.log('Lib -> Analytics -> UserBirthday', e);
      }
    })();
  }

  // change users telephone about screen
  static UserTelephone(): void {
    (async () => {
      try {
        await analytics().logEvent('EDIT_REGISTRATION_DATA_FIELD_TELEPHONE', {
          date: dayjs().format('DD-MM-YYYY HH:mm:ss'),
          user_device_os: Platform.OS,
        });
      } catch (e) {
        Logger.log('Lib -> Analytics -> UserTelephone', e);
      }
    })();
  }

  // save users data profile
  static UserSaveDataProfile(): void {
    (async () => {
      try {
        await analytics().logEvent('CLICK_SAVE_REGISTRATION_DATA', {
          date: dayjs().format('DD-MM-YYYY HH:mm:ss'),
          user_device_os: Platform.OS,
        });
      } catch (e) {
        Logger.log('Lib -> Analytics -> UserSaveDataProfile', e);
      }
    })();
  }

  // save users suggestions
  static SaveSuggestion(): void {
    (async () => {
      try {
        await analytics().logEvent('CLICK_SAVE_SUGGESTIONS_BUTTON', {
          date: dayjs().format('DD-MM-YYYY HH:mm:ss'),
          user_device_os: Platform.OS,
        });
      } catch (e) {
        Logger.log('Lib -> Analytics -> SaveSuggestion', e);
      }
    })();
  }

  // Register user open sponsored link
  static SponsorLinkOpen(): void {
    (async () => {
      try {
        await analytics().logEvent('SPONSOR_LINK_OPEN', {
          date: dayjs().format('DD-MM-YYYY HH:mm:ss'),
          user_device_os: Platform.OS,
        });
      } catch (e) {
        Logger.log('Lib -> Analytics -> SponsorLinkOpen', e);
      }
    })();
  }
}
