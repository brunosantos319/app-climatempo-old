/**
 * @author Fábio Pereira <fabio.pereira.gti@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import {StyleSheet} from 'react-native';
import Colors from '~/lib/Colors';

export default (StyleSheet.create({
  Box: {
    height: 300,
  },

  BoxCity: {
    borderBottomColor: Colors.Gray,
    borderBottomWidth: 0.5,
    paddingBottom: 10,
    paddingTop: 5,
  },

  Capital: {
    color: Colors.Gray,
    fontSize: 16,
    paddingLeft: 25,
  },

  CityName: {
    fontSize: 16,
    fontWeight: '600',
  },

  Container: {
    backgroundColor: Colors.White,
    flex: 1,
  },

  Fonts: {
    flex: 1,
    justifyContent: 'flex-end',
  },

  Form: {
    flex: 5,
    justifyContent: 'center',
  },

  Item: {
    color: Colors.White,
    fontSize: 16,
    marginLeft: 10,
    marginTop: 5,
  },

  Logo: {
    alignSelf: 'center',
    marginBottom: 15,
  },

  Message: {
    color: Colors.Black,
    fontSize: 16,
    marginBottom: 20,
    marginTop: 20,
    textAlign: 'justify',
  },

  Row: {
    flexDirection: 'row',
  },

  Top: {
    marginTop: 15,
  },

  Top5: {
    top: 5,
  },

  Width: {
    width: '100%',
  },
}): Object);
