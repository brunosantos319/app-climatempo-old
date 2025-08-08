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

  Emoji: {
    fontSize: 80,
  },

  Info: {
    color: Colors.SilverChalice,
    fontSize: 10,
    marginLeft: 15,
    marginTop: 5,
  },

  Input: {
    alignSelf: 'center',
    backgroundColor: Colors.Ice,
    borderColor: Colors.SilverChalice,
    borderRadius: 4,
    borderWidth: 0.5,
    marginTop: 10,
    minHeight: 100,
    padding: 15,
    width: '90%',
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

  Start: {
    alignItems: 'flex-start',
  },

  Text: {
    color: Colors.Black,
    fontSize: 10,
    fontWeight: '300',
    marginTop: 5,
    paddingLeft: 15,
    paddingRight: 15,
  },

  Title: {
    color: Colors.Black,
    fontFamily: 'Roboto-Medium',
    fontSize: 17,
    marginBottom: 10,
    paddingLeft: 15,
    paddingRight: 15,
    textAlign: 'center',
  },
}): Object);
