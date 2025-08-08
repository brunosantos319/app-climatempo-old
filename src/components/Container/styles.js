/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import {StyleSheet} from 'react-native';
import Colors from '~/lib/Colors';

export default (StyleSheet.create({
  Container: {
    backgroundColor: Colors.White,
    flex: 1,
  },

  Content: {
    flexGrow: 1,
    justifyContent: 'space-between',
  },

  Flex: {
    flex: 1,
  },

  Padding: {
    padding: 15,
  },

  Scrollview: {
    flexGrow: 1,
  },
}): Object);
