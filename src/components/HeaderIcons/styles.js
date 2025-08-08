/**
 * @author Bruno Oliveira <bruno.oliveira@climatempo.com.br>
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

  Flex: {
    flex: 1,
  },

  HeaderIcon: {
    justifyContent: 'space-between',
    right: 0,
  },

  Image: {
    height: 33,
    width: 33,
  },

  Item: {
    alignItems: 'center',
    flex: 1,
  },

  Right5: {
    right: 5,
  },

  Row: {
    flexDirection: 'row',
  },

  Width80: {
    width: '80%',
  },

  Width90: {
    width: '90%',
  },
}): Object);
