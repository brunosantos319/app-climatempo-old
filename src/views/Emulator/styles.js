/**
 * @author Fábio Pereira <fabio.pereira.gti@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import {StyleSheet, Dimensions} from 'react-native';
import Colors from '~/lib/Colors';

export default (StyleSheet.create({
  Center: {
    alignItems: 'center',
  },

  Container: {
    backgroundColor: Colors.Denim,
    flex: 1,
    height: Dimensions.get('window').height - 80,
  },

  Fonts: {
    flex: 1,
    marginTop: '30%',
  },

  Logo: {
    alignSelf: 'center',
    marginBottom: 15,
  },

  Message: {
    color: Colors.White,
    fontSize: 14,
    fontWeight: '400',
    marginTop: 15,
    paddingLeft: 15,
    paddingRight: 15,
    textAlign: 'justify',
  },
}): Object);
