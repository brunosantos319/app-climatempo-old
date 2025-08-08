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
  Input: {
    borderColor: Colors.Mercury,
    borderRadius: 10,
    borderWidth: 1,
    height: 120,
    marginBottom: 20,
    marginTop: 20,
    padding: 15,
  },

  Text: {
    textAlign: 'center',
  },
}): Object);
