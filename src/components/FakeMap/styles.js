/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import {StyleSheet} from 'react-native';
import Colors from '~/lib/Colors';

export default (StyleSheet.create({
  Box: {
    alignItems: 'center',
    backgroundColor: Colors.Denim,
    borderRadius: 100,
    bottom: 15,
    flexDirection: 'row',
    justifyContent: 'center',
    minWidth: 180,
    padding: 15,
  },

  Color: {
    color: Colors.White,
  },

  Container: {
    alignItems: 'center',
    position: 'absolute',
    top: '50%',
    width: '100%',
  },

  Explore: {
    color: Colors.White,
    fontWeight: 'bold',
    marginRight: 5,
  },

  Full: {
    marginBottom: 15,
    width: '100%',
  },

  Image: {
    resizeMode: 'contain',
    width: '100%',
  },

  Text: {
    position: 'absolute',
    right: 20,
    top: 10,
    transform: [{scaleX: -1}],
  },
}): Object);
