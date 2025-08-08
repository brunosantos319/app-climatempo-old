/**
 * @author Fábio Pereira <fabio.pereira.gti@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import {Platform, StyleSheet} from 'react-native';
import Colors from '~/lib/Colors';

export default (StyleSheet.create({
  Container: {
    backgroundColor: Colors.White,
    flex: 1,
  },

  Flex: {
    flex: 1,
  },

  Input: {
    borderBottomColor: Colors.Mercury,
    elevation: 13,
    shadowColor: Platform.OS === 'ios' ? Colors.Gray : Colors.Mercury,
    shadowOffset: {
      height: 6,
      width: 0,
    },
    shadowOpacity: 0.39,
    shadowRadius: 8.3,
  },
}): Object);
