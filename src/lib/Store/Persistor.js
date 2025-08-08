/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 */
import {persistReducer} from 'redux-persist';
import AsyncStorage from '@react-native-community/async-storage';

const config = {
  key: 'Climatempo',
  storage: AsyncStorage,
  whitelist: [
    'fifteen',
    'hourly',
    'infos',
    'lightning',
    'locales',
    'location',
    'meteorological',
    'moon',
    'natives',
    'now',
    'sun',
    'today',
    'user',
    'list',
    'shortcuts',
  ],
};

/**
 * Returns an enhanced reducer
 * @param {Function} reducers
 */
export default reducers => persistReducer(config, reducers);
