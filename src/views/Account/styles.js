/**
 * @author Fábio Pereira <fabio.pereira.gti@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import {StyleSheet, Platform} from 'react-native';
import Colors from '~/lib/Colors';
import Constants from '~/config/Constants';

export default (StyleSheet.create({
  Container: {
    flex: 1,
    paddingBottom: 15,
  },

  MarginBottom: {
    marginBottom: 15,
  },

  MarginTop: {
    marginTop: 20,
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

  Save: {
    color: Colors.Ice,
    fontSize: 15,
  },

  Text: {
    fontFamily: 'Roboto-Medium',
    fontSize: 15,
    marginLeft: 30,
  },
}): Object);
