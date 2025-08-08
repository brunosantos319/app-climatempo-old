/**
 * @author Fábio Pereira <fabio.pereira.gti@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import {StyleSheet, Dimensions} from 'react-native';
import Colors from '~/lib/Colors';
import Fonts from '~/lib/DynamicFonts';

const {width} = Dimensions.get('window');

export default (StyleSheet.create({
  Ad: {
    marginTop: 20,
  },

  Box: {
    flex: 10,
    marginBottom: 35,
    paddingLeft: 20,
    paddingRight: 20,
  },

  City: {
    alignItems: 'center',
    flexDirection: 'row',
    paddingBottom: 7,
  },

  CityName: {
    fontSize: width > 500 ? 25 : Fonts(25),
  },

  Container: {
    backgroundColor: Colors.White,
    height: '100%',
    textAlign: 'center',
    width: '100%',
  },

  MarginBottom: {
    marginBottom: 10,
  },

  Phrase: {
    fontFamily: 'Roboto-Medium',
    fontSize: 16,
    paddingBottom: 10,
  },

  Registers: {
    color: Colors.Gray,
    fontSize: 15,
    paddingTop: 15,
  },

  Title: {
    color: Colors.Gray,
    fontSize: 15,
    paddingBottom: 7,
  },

  Variables: {
    color: Colors.Gray,
    fontSize: 15,
  },

  VariablesContainer: {
    marginLeft: 10,
  },
}): Object);
