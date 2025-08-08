/**
 * @author Fábio Pereira <fabio.pereira.gti@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import {StyleSheet} from 'react-native';
import Colors from '~/lib/Colors';

export default (StyleSheet.create({
  Center: {
    alignItems: 'center',
  },

  Container: {
    backgroundColor: Colors.Denim,
    flex: 1,
  },

  Flex: {
    flex: 1,
  },

  Loading: {
    alignItems: 'center',
    backgroundColor: Colors.White,
    height: '100%',
    justifyContent: 'center',
    position: 'absolute',
    width: '100%',
  },

  Text: {
    color: Colors.Denim,
    fontSize: 14,
    marginTop: 20,
  },
}): Object);
