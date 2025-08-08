/**
 * @author Bruno Henrique <bruno.oliveira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import {StyleSheet} from 'react-native';
import Colors from '~/lib/Colors';

export default (StyleSheet.create({
  BoxButton: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 25,
    width: '100%',
  },

  ButtonModeOne: {
    alignItems: 'center',
    backgroundColor: Colors.Denim,
    borderRadius: 5,
    height: 50,
    justifyContent: 'center',
    width: '45%',
  },

  ButtonModeTwo: {
    alignItems: 'center',
    backgroundColor: Colors.Denim,
    borderRadius: 5,
    height: 50,
    justifyContent: 'center',
    width: '60%',
  },

  Center: {
    alignItems: 'center',
    justifyContent: 'center',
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
    fontSize: 18,
    marginTop: 20,
    paddingLeft: 10,
    paddingRight: 10,
    textAlign: 'center',
  },

  TextButton: {
    color: Colors.Ice,
    fontFamily: 'Roboto-Medium',
  },
}): Object);
