/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import {StyleSheet} from 'react-native';
import Colors from '~/lib/Colors';

export default (StyleSheet.create({
  Active: {
    borderBottomColor: Colors.Lochmara,
    borderBottomWidth: 3,
    color: Colors.Black,
  },

  Disabled: {
    borderBottomColor: Colors.Transparent,
    color: Colors.Gray,
  },

  Inactive: {
    borderBottomColor: Colors.Mercury,
    color: Colors.Gray,
  },

  Input: {
    backgroundColor: Colors.Transparent,
    borderBottomWidth: 2,
    color: Colors.Black,
    fontSize: 16,
    height: 50,
    marginTop: 10,
    paddingLeft: 30,
    paddingRight: 30,
    textAlign: 'center',
  },
}): Object);
