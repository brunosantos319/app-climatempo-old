/**
 * @author Fábio Pereira <fabio.pereira.gti@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import {StyleSheet} from 'react-native';
import Colors from '~/lib/Colors';

export default (StyleSheet.create({
  Animation: {
    width: 200,
  },

  Button: {
    alignItems: 'center',
    backgroundColor: Colors.Lochmara,
    borderRadius: 5,
    height: 40,
    justifyContent: 'center',
    marginTop: 20,
    width: 180,
  },

  Container: {
    alignItems: 'center',
    alignSelf: 'center',
    backgroundColor: Colors.White,
    flex: 1,
    flexDirection: 'column',
    justifyContent: 'center',
  },

  DenyButton: {
    color: Colors.Gray,
  },

  Hello: {
    fontSize: 25,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },

  Radio: {
    alignItems: 'center',
    borderRadius: 5,
    height: 40,
    justifyContent: 'center',
    marginTop: 10,
    width: 300,
  },

  TermsButton: {
    color: Colors.Gray,
    fontSize: 15,
    textAlign: 'center',
  },

  TermsLink: {
    alignItems: 'center',
    bottom: 10,
    color: Colors.Gray,
    fontSize: 15,
    justifyContent: 'center',
    textAlign: 'center',
    textDecorationLine: 'underline',
  },

  Text: {
    color: Colors.DoveGray,
    fontSize: 16,
    marginBottom: 15,
    maxWidth: '80%',
    textAlign: 'justify',
  },

  TextButton: {
    color: Colors.White,
    fontSize: 16,
    textAlign: 'center',
  },
}): Object);
