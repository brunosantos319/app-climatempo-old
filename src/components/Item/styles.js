/**
 * @author Fábio Pereira <fabio.pereira.gti@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import {StyleSheet} from 'react-native';
import Colors from '~/lib/Colors';

export default (StyleSheet.create({
  Box: {
    alignItems: 'center',
    flexDirection: 'row',
  },

  Colors: {
    color: Colors.Gray,
  },

  Container: {
    alignItems: 'center',
    borderBottomColor: Colors.Mercury,
    borderBottomWidth: 0.5,
    flexDirection: 'row',
    paddingBottom: 10,
    paddingTop: 10,
  },

  Icon: {
    borderRadius: 10,
  },

  Item: {
    flexDirection: 'row',
    margin: 5,
  },

  Last: {
    borderBottomWidth: 0,
  },

  Row: {
    flexDirection: 'row',
  },

  Text: {
    fontSize: 16,
    marginLeft: 20,
  },

  Value: {
    alignItems: 'center',
    flexDirection: 'row',
    position: 'absolute',
    right: 0,
  },
}): Object);
