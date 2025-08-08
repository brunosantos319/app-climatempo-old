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
    borderBottomColor: Colors.Mercury,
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
    marginTop: 10,
    minHeight: 50,
    paddingLeft: 15,
    paddingRight: 30,
  },

  Label: {
    color: Colors.Gray,
    paddingLeft: 15,
    position: 'absolute',
    width: '100%',
  },

  LabelActive: {
    color: Colors.Black,
  },

  Padding: {
    marginBottom: 10,
    marginTop: 5,
  },
}): Object);
