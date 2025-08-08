/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import {StyleSheet} from 'react-native';
import Colors from '~/lib/Colors';

export default (StyleSheet.create({
  IconLeft: {
    left: 15,
    position: 'absolute',
  },

  IconRight: {
    position: 'absolute',
    right: 15,
  },

  Item: {
    backgroundColor: Colors.White,
    borderBottomColor: Colors.Mercury,
    borderBottomWidth: 1,
    height: 70,
  },

  Row: {
    alignItems: 'center',
    flexDirection: 'row',
  },

  Text: {
    left: 50,
  },

  Touchable: {
    height: '100%',
    justifyContent: 'center',
  },
}): Object);
