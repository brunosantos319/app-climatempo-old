/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import {StyleSheet} from 'react-native';
import Colors from '~/lib/Colors';

export default (StyleSheet.create({
  Button: {
    alignItems: 'center',
    backgroundColor: Colors.Blue,
    borderColor: Colors.Blue,
    borderRadius: 100,
    borderWidth: 1,
    justifyContent: 'center',
    padding: 10,
    width: '100%',
  },

  Container: {
    flexDirection: 'row',
    marginTop: 30,
  },

  Text: {
    color: Colors.White,
    fontSize: 18,
  },
}): Object);
