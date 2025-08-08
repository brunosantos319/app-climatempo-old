/**
 * @author Fábio Pereira <fabio.pereira.gti@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import {Platform, StyleSheet, Dimensions} from 'react-native';
import Constants from '~/config/Constants';
import Colors from '~/lib/Colors';

export default (StyleSheet.create({
  Box: {
    flex: 1,
  },

  Container: {
    backgroundColor: Colors.White,
    flex: 1,
  },

  Flex: {
    flex: 1,
  },

  Height: {
    height: (Dimensions.get('window').height * 55) / 100,
  },

  Icon: {
    bottom: -10,
    position: 'absolute',
    right: 15,
  },

  Info: {
    borderBottomColor: Colors.Mercury,
    borderBottomWidth: 0.5,
    margin: 15,
    paddingBottom: 15,
  },

  Input: {
    borderBottomColor: Colors.Mercury,
    elevation: 13,
    shadowOpacity: 0.39,
    shadowRadius: 8.3,
  },

  Item: {
    backgroundColor: Colors.White,
    borderTopColor: Colors.Mercury,
    borderTopWidth: 1,
    height: 70,
  },

  Message: {
    color: Colors.Gray,
    fontSize: 15,
    fontWeight: '500',
  },

  RightButtom: {
    height: '100%',
    justifyContent: 'center',
    position: 'absolute',
    right: 15,
    top: Platform.select({
      android: 0,
      ios: Constants.IS_IPHONE_X ? 30 : 20,
    }),
    width: 50,
    zIndex: 99,
  },

  Row: {
    flexDirection: 'row',
  },

  Save: {
    color: Colors.Ice,
    fontSize: 15,
  },

  Text: {
    left: 15,
  },

  Title: {
    fontFamily: 'Roboto-Medium',
    fontSize: 16,
    marginBottom: 5,
  },

  Touchable: {
    height: '100%',
    justifyContent: 'center',
  },
}): any);
