/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import {StyleSheet} from 'react-native';
import Colors from '~/lib/Colors';

export default (StyleSheet.create({
  DatePicker: {
    borderBottomColor: Colors.Mercury,
    borderBottomWidth: 2,
    height: 60,
    width: '100%',
  },

  Icon: {
    marginLeft: 0,
    position: 'absolute',
    right: 0,
    top: 20,
  },

  Input: {
    borderWidth: 0,
    marginRight: 40,
    top: 15,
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

  Text: {
    color: Colors.Gray,
    left: 15,
    marginTop: 25,
    position: 'absolute',
  },
}): Object);
