/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import {StyleSheet, Platform} from 'react-native';
import Colors from '~/lib/Colors';

export default (StyleSheet.create({
  Input: {
    borderWidth: 0,
    marginRight: 40,
    top: Platform.select({android: 10, ios: 25}),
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

  Picker: {
    borderBottomColor: Colors.Mercury,
    borderBottomWidth: 2,
    height: 60,
    width: '100%',
  },

  Text: {
    color: Colors.Gray,
    left: Platform.select({android: 10, ios: 15}),
    position: 'absolute',
  },
}): Object);
