/**
 * Native Module TailTarget
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import {NativeModules, Platform} from 'react-native';
const {TailTargetModule} = NativeModules;

export default (Platform.select({
  android: {
    ...TailTargetModule,
    // $FlowFixMe
    DEBUG: __DEV__,
    // $FlowFixMe
    PROD: !__DEV__,
  },

  ios: {
    init: (email: string, dev: boolean): any => null,
  },
}): Object);
