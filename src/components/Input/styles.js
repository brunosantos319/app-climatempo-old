/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import {StyleSheet} from 'react-native';
import Colors from '~/lib/Colors';

export default (StyleSheet.create({
  Container: {
    alignSelf: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    width: '100%',
  },

  Icon: {
    bottom: 15,
    position: 'absolute',
    right: 30,
  },

  Input: {
    alignSelf: 'center',
    backgroundColor: Colors.White,
    borderColor: Colors.White,
    borderRadius: 10,
    borderWidth: 1,
    color: Colors.SilverChalice,
    fontSize: 16,
    height: 60,
    marginTop: 15,
    paddingLeft: 10,
    paddingRight: 10,
  },
}): Object);
