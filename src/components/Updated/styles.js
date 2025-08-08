/**
 * @author Fábio Pereira <fabio.pereira.gti@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import {StyleSheet} from 'react-native';
import Colors from '~/lib/Colors';

export default (StyleSheet.create({
  Image: {
    tintColor: Colors.Gray,
  },

  Text: {
    color: Colors.Gray,
    fontSize: 13,
    marginLeft: 5,
  },

  Update: {
    flexDirection: 'row',
    position: 'absolute',
    right: 0,
  },
}): Object);
