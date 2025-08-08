/**
 * @author Fábio Pereira <fabio.pereira.gti@climatempo.com.br>
 * @author Bruno Oliveira <bruno.oliveira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import {StyleSheet, Dimensions} from 'react-native';
import Colors from '~/lib/Colors';
import Fonts from '~/lib/DynamicFonts';

const {width} = Dimensions.get('window');

export default (StyleSheet.create({
  Absolute: {
    position: 'absolute',
  },

  AlignCenter: {
    alignItems: 'center',
  },

  Back: {
    color: Colors.Denim,
    fontFamily: 'Roboto-Medium',
    fontSize: 15,
    marginLeft: 0,
    top: 3,
  },

  Bar: {
    alignItems: 'center',
    borderBottomColor: Colors.Mercury,
    borderBottomWidth: 0.5,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingBottom: 20,
  },

  Bottom: {
    marginBottom: 3,
  },

  Box: {
    flex: 10,
    marginBottom: 35,
    paddingLeft: 20,
    paddingRight: 20,
  },

  Button: {
    flex: 2,
    justifyContent: 'flex-start',
  },

  Center: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
  },

  Circle: {
    alignItems: 'center',
    backgroundColor: Colors.Mercury,
    borderRadius: 20,
    height: 25,
    justifyContent: 'center',
    width: 40,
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

  Flex: {
    flex: 1,
  },

  Flex4: {
    flex: 4,
  },

  Flex6: {
    flex: 6,
  },

  FullWidth: {
    width: '100%',
  },

  GrayText: {
    color: Colors.Gray,
    fontSize: Fonts(12),
    textAlign: 'center',
  },

  Hour: {
    borderBottomColor: Colors.Mercury,
    borderBottomWidth: 0.5,
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingBottom: 5,
    paddingTop: 10,
  },

  HourToHour: {
    alignSelf: 'center',
    color: Colors.Denim,
    fontFamily: 'Roboto-Medium',
    fontSize: 15,
    marginBottom: 4,
  },

  Icon: {
    height: 40,
    width: 40,
  },

  Icons: {
    flex: 4,
  },

  Info: {
    marginLeft: 100,
  },

  Item: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
  },

  MarginBottom: {
    marginBottom: 10,
  },

  Phrase: {
    color: Colors.DoveGray,
    fontFamily: 'Roboto-Medium',
    fontSize: 16,
    paddingBottom: 7,
  },

  Registers: {
    color: Colors.Gray,
    fontSize: 15,
    marginTop: 15,
  },

  Right10: {
    marginRight: 10,
  },

  Right5: {
    marginRight: 5,
  },

  Row: {
    flexDirection: 'row',
  },

  SelfCenter: {
    alignSelf: 'center',
  },

  Space: {
    marginBottom: 10,
  },

  Text: {
    fontFamily: 'Roboto-Medium',
    fontSize: Fonts(15),
  },

  Title: {
    color: Colors.Gray,
    fontSize: 15,
    paddingBottom: 7,
  },

  Top: {
    paddingTop: 5,
  },

  Variables: {
    color: Colors.Gray,
    fontSize: 15,
  },

  VariablesContainer: {
    marginLeft: 10,
  },
}): any);
