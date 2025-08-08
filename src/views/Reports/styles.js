/**
 * @author Fábio Pereira <fabio.pereira.gti@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import {StyleSheet} from 'react-native';
import Colors from '~/lib/Colors';

export default (StyleSheet.create({
  Block: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 15,
  },

  Box: {
    flex: 1,
    justifyContent: 'center',
    padding: 15,
  },

  Button: {
    alignItems: 'center',
    backgroundColor: Colors.Denim,
    borderRadius: 100,
    height: 45,
    justifyContent: 'center',
    margin: 10,
    width: 120,
  },

  Button2: {
    alignItems: 'center',
    backgroundColor: Colors.Denim,
    borderRadius: 100,
    height: 45,
    justifyContent: 'center',
    margin: 10,
    width: 200,
  },

  Center: {
    alignItems: 'center',
  },

  Cloud: {
    fontSize: 70,
    textAlign: 'center',
  },

  Link: {
    alignItems: 'center',
    height: 45,
    justifyContent: 'center',
    margin: 10,
  },

  Message: {
    marginTop: 10,
    textAlign: 'center',
  },

  SuccessMessage: {
    marginBottom: 10,
    textAlign: 'center',
  },

  Text: {
    color: 'white',
    fontFamily: 'Roboto-Medium',
  },

  TextLink: {
    color: 'gray',
    fontFamily: 'Roboto-Medium',
  },

  Title: {
    fontFamily: 'Roboto-Medium',
    fontSize: 16,
    textAlign: 'center',
  },
}): Object);
