/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import {Platform} from 'react-native';
import {createIconSetFromIcoMoon} from 'react-native-vector-icons';
import FontConfig from './climatempo.json';

export default (createIconSetFromIcoMoon(
  FontConfig,
  Platform.OS === 'android' ? 'Climatempo' : 'icomoon',
  'Climatempo.ttf',
): any);
