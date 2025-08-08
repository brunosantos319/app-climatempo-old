/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import {Dimensions} from 'react-native';

export default (fontSize: number, standardWidth: number = 414): number => {
  const {width} = Dimensions.get('window');
  const percent = (fontSize * width) / standardWidth;
  return Math.round(percent);
};
