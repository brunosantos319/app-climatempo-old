/**
 * @author Fábio Pereira <fabio.pereira.gti@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import {StyleSheet} from 'react-native';
import Colors from '~/lib/Colors';

export default (StyleSheet.create({
  Container: {
    flex: 1,
    paddingBottom: 15,
  },

  DeleteAccount: {
    color: Colors.Red,
    textAlign: 'center',
  },

  Padding: {
    padding: 10,
  },
}): Object);
