/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import {StyleSheet, Platform} from 'react-native';
import Colors from '~/lib/Colors';
import Constants from '~/config/Constants';

export default (StyleSheet.create({
  Active: {
    backgroundColor: Colors.Denim,
    height: 3,
    position: 'absolute',
    width: '25%',
  },

  Border: {
    backgroundColor: Colors.Mercury,
    height: 3,
    position: 'absolute',
    width: '100%',
  },

  Color: {
    color: Colors.Denim,
  },

  Container: {
    backgroundColor: Colors.White,
    bottom: 0,
    flexDirection: 'row',
    height: Platform.select({
      android: 55,
      ios: Constants.IS_IPHONE_X ? 85 : 55,
    }),
    width: '100%',
    zIndex: 9999,
  },

  Icon: {
    height: 20,
    marginTop: 5,
    width: 20,
  },

  Text: {
    color: Colors.Gray,
    fontSize: 13,
    marginTop: 2,
  },

  TintColor: {
    tintColor: Colors.Denim,
  },

  TintColorInactive: {
    tintColor: Colors.Gray,
  },

  Touchable: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'flex-start',
    paddingTop: 5,
  },
}): Object);
