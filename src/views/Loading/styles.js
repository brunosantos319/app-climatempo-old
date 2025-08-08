/**
 * @author Raquel Santiago <raquel.santiago@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import {StyleSheet, Dimensions} from 'react-native';
import Colors from '~/lib/Colors';

export default (StyleSheet.create({
  Container: {
    backgroundColor: Colors.Denim,
    flex: 1,
    height: Dimensions.get('window').height - 80,
  },

  Fonts: {
    flex: 1,
    justifyContent: 'center',
  },

  Logo: {
    alignSelf: 'center',
    marginBottom: 15,
  },
}): Object);
