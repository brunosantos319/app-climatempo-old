/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import {StyleSheet} from 'react-native';
import Colors from '~/lib/Colors';

export default (StyleSheet.create({
  Box: {
    alignItems: 'center',
    borderColor: Colors.Gray,
    borderWidth: 1,
    flexDirection: 'column',
    height: 15,
    justifyContent: 'center',
    width: 15,
  },

  Check: {
    color: Colors.Denim,
    marginRight: 2,
  },

  Container: {
    alignItems: 'center',
    flexDirection: 'row',
  },
}): Object);
