/**
 * @author Fábio Pereira <fabio.pereira.gti@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import {StyleSheet} from 'react-native';
import Colors from '~/lib/Colors';

export default (StyleSheet.create({
  Container: {
    alignItems: 'center',
    backgroundColor: Colors.White,
    flex: 1,
  },

  Fonts: {
    flex: 1,
    justifyContent: 'center',
    minHeight: 100,
  },

  Form: {
    alignItems: 'center',
    flex: 4,
    justifyContent: 'center',
  },

  Logo: {
    marginBottom: 35,
    marginTop: 35,
  },
}): Object);
