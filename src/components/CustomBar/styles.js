/**
 * @author Fábio Pereira <fabio.pereira.gti@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import {StyleSheet, Platform, Dimensions} from 'react-native';
import Colors from '~/lib/Colors';
import Fonts from '~/lib/DynamicFonts';
import Contants from '~/config/Constants';

const {width} = Dimensions.get('window');

export default (StyleSheet.create({
  Box: {
    backgroundColor: Colors.Denim,
    flexDirection: 'row',
    height: Contants.BAR_HEIGHT,
    zIndex: 9999,
  },

  Center: {
    alignSelf: 'center',
  },

  Container: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
  },

  IconSearch: {
    color: 'white',
    marginLeft: 5,
    marginTop: Platform.select({
      android: 0,
      ios: 5,
    }),
    transform: [{scale: 1}],
  },

  More: {
    color: Colors.Ice,
  },

  Subtitle: {
    alignSelf: 'center',
    color: Colors.White,
    fontSize: 13,
  },

  Text: {
    flex: 4,
    justifyContent: 'center',
  },

  Title: {
    alignSelf: 'center',
    color: Colors.White,
    fontSize: width > 500 ? 18 : Fonts(18),
  },

  TitleBox: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
  },

  Top: {
    marginTop: Platform.select({
      android: 2,
      ios: Contants.IS_IPHONE_X ? 30 : 15,
    }),
  },
}): Object);
