/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import {StyleSheet, Dimensions} from 'react-native';
import Colors from '~/lib/Colors';
import Fonts from '~/lib/DynamicFonts';

const {width} = Dimensions.get('window');

export default (StyleSheet.create({
  Box: {
    alignItems: 'center',
    flexDirection: 'row',
  },

  Container: {
    height: 55,
    justifyContent: 'center',
    padding: 15,
  },

  Flex2: {
    flex: 2,
  },

  Flex4: {
    flex: 4,
  },

  Last: {
    borderBottomColor: Colors.Mercury,
    borderBottomWidth: 1,
    marginBottom: 15,
  },

  Message: {
    flex: 1,
    fontFamily: 'Roboto-Medium',
    fontSize: width > 500 ? 20 : Fonts(15),
  },

  Status: {
    color: Colors.Gray,
    fontSize: width > 500 ? 20 : Fonts(15),
    marginLeft: '20%',
    textAlign: 'center',
  },
}): Object);
