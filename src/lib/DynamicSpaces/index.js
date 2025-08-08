/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import {Dimensions} from 'react-native';

export default (space: number): number => {
  const {width} = Dimensions.get('window');
  return width <= 350 ? Math.round(space / 2) : space;
};
