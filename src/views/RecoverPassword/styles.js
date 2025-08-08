/**
 * @author Fábio Pereira <fabio.pereira.gti@climatempo.com.br>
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

  Fonts: {
    flex: 1,
    justifyContent: 'center',
  },

  Form: {
    flex: 7,
  },

  Logo: {
    alignSelf: 'center',
    marginBottom: 35,
    marginTop: 35,
  },

  Margin: {
    marginTop: 15,
  },
}): Object);
