/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import {StyleSheet, Dimensions} from 'react-native';
import Fonts from '~/lib/DynamicFonts';

const {width} = Dimensions.get('window');

export default (StyleSheet.create({
  Button: {
    alignItems: 'center',
    alignSelf: 'center',
    borderRadius: 10,
    borderWidth: 1,
    height: 60,
    justifyContent: 'center',
    marginBottom: 15,
    width: Dimensions.get('window').width - 65,
  },

  Icon: {
    left: 20,
    position: 'absolute',
  },

  Text: {
    color: 'white',
    fontSize: width > 500 ? 20 : Fonts(15),
  },

  TextCenter: {
    color: 'white',
    fontSize: width > 500 ? 20 : Fonts(15),
    textAlign: 'center',
  },
}): Object);
