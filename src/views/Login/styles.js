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

  Loading: {
    marginTop: 30,
  },

  Logo: {
    alignSelf: 'center',
  },

  Margin: {
    marginTop: 15,
  },

  Wait: {
    color: Colors.SilverChalice,
    fontSize: 16,
    marginTop: 20,
    textAlign: 'center',
  },
}): Object);
