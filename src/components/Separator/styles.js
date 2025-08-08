/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import {StyleSheet} from 'react-native';
import Colors from '~/lib/Colors';

export default (StyleSheet.create({
  Container: {
    alignItems: 'center',
    alignSelf: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    margin: 5,
    marginBottom: 15,
    maxWidth: 335,
  },

  Line: {
    borderBottomWidth: 1,
    borderColor: Colors.Gray,
    flex: 3,
  },

  Text: {
    color: Colors.Gray,
    flex: 1,
    fontSize: 18,
    fontStyle: 'italic',
    textAlign: 'center',
  },
}): Object);
