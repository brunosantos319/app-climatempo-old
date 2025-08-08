/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import {StyleSheet} from 'react-native';
import Colors from '~/lib/Colors';

export default (StyleSheet.create({
  Center: {
    alignItems: 'center',
    justifyContent: 'center',
  },

  Image: {
    height: 100,
    resizeMode: 'contain',
    width: 100,
  },

  Modal: {
    backgroundColor: Colors.White,
    borderRadius: 5,
    padding: 15,
    width: '90%',
  },

  Right: {
    textAlign: 'right',
  },

  Text: {
    color: Colors.Gray,
    fontSize: 18,
    paddingLeft: 30,
    paddingRight: 30,
    textAlign: 'center',
  },

  Title: {
    color: Colors.Black,
    fontSize: 18,
    lineHeight: 30,
    textAlign: 'center',
  },
}): Object);
