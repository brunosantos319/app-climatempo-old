/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import {StyleSheet, Dimensions} from 'react-native';
import Fonts from '~/lib/DynamicFonts';

const {width} = Dimensions.get('window');

export default (StyleSheet.create({
  Block: {
    flexDirection: 'row',
  },

  Container: {
    alignItems: 'center',
    flex: 1,
    marginBottom: 20,
  },

  Text: {
    fontSize: width > 500 ? 15 : Fonts(15),
    marginTop: 5,
  },
}): Object);
