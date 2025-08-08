import {NativeModules, Platform} from 'react-native';
const {Utils} = NativeModules;

export default {
  hasSoftKeys: (): Boolean => {
    if (Platform.OS === 'android') {
      return Utils.hasSoftKeys;
    }

    return false;
  },

  softKeysHeight: (): number => {
    if (Platform.OS === 'android') {
      return Number(Utils.softKeysHeight);
    }

    return 0;
  },
};
