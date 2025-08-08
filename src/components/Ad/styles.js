/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import {StyleSheet} from 'react-native';
import Colors from '~/lib/Colors';

export default (StyleSheet.create({
  Ad: {
    alignItems: 'center',
    backgroundColor: Colors.Transparent,
    height: 233,
    justifyContent: 'center',
    overflow: 'hidden',
    width: '100%',
  },

  AlignCenter: {
    alignItems: 'center',
  },

  Close: {
    alignItems: 'center',
    backgroundColor: Colors.White,
    borderTopLeftRadius: 5,
    borderTopRightRadius: 5,
    height: 20,
    justifyContent: 'center',
    left: 20,
    width: 35,
    zIndex: 99999,
  },

  Container: {
    bottom: 0,
    overflow: 'hidden',
    position: 'absolute',
    width: '100%',
    zIndex: 999,
  },

  X: {
    color: 'white',
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
  },
}): Object);
