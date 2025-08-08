import {NativeModules, Platform} from 'react-native';
const {Geobehavior, Notification, AppBehaviour} = NativeModules;

export default {
  init: () => {
    if (Platform.OS === 'android') {
      Geobehavior.init(__DEV__);
      Notification.init(__DEV__);
      AppBehaviour.init();
    }
  },

  permissions: () => {
    if (Platform.OS === 'android') {
      Geobehavior.getPermissions();
    }
  },
};
