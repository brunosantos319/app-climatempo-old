/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import {StyleSheet} from 'react-native';
import Colors from '~/lib/Colors';

export default (StyleSheet.create({
  Container: {
    alignSelf: 'center',
    padding: 10,
  },

  Link: {
    alignSelf: 'center',
    color: Colors.Denim,
    fontSize: 16,
    fontStyle: 'italic',
    padding: 10,
    textAlign: 'center',
    textDecorationLine: 'underline',
  },

  Radio: {
    alignSelf: 'center',
    color: Colors.Black,
    fontSize: 16,
  },
}): Object);
