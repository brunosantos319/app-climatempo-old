/**
 * @author Fábio Pereira <fabio.pereira.gti@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import {StyleSheet, Platform, Dimensions} from 'react-native';
import Colors from '~/lib/Colors';
import Constants from '~/config/Constants';
import Font from '~/lib/DynamicFonts';

export default (StyleSheet.create({
  Add: {
    alignItems: 'center',
    alignSelf: 'center',
    backgroundColor: Colors.Blue,
    borderRadius: 100,
    height: 55,
    justifyContent: 'center',
    marginBottom: 40,
    marginTop: 10,
    width: 230,
  },

  AddText: {
    color: Colors.White,
    fontSize: 16,
    fontWeight: 'bold',
  },

  Alert: {
    borderBottomColor: Colors.Mercury,
    borderBottomWidth: 0.5,
    height: 80,
    justifyContent: 'center',
    width: '100%',
  },

  AlignCenter: {
    alignItems: 'center',
  },

  Block: {
    backgroundColor: Colors.White,
    flex: 1,
  },

  Button: {
    bottom: 10,
    flex: 1,
  },

  ButtonText: {
    alignSelf: 'center',
    color: Colors.White,
    fontSize: 15,
    marginRight: 15,
    textAlign: 'right',
    width: 70,
  },

  City: {
    alignItems: 'center',
    backgroundColor: Colors.Alabaster,
    borderRadius: 8,
    height: 86,
    marginTop: 10,
    paddingLeft: 10,
  },

  Close: {
    paddingLeft: 10,
  },

  Container: {
    backgroundColor: Colors.White,
    flex: 1,
    paddingLeft: 15,
    paddingRight: 15,
  },

  Current: {
    marginLeft: 5,
    transform: [{rotate: '0deg'}],
  },

  Description: {
    borderBottomColor: Colors.Mercury,
    borderBottomWidth: 0.5,
    paddingBottom: 15,
    paddingTop: 15,
  },

  Flex: {
    flex: 1,
  },

  Font16: {
    fontFamily: 'Roboto-Medium',
    fontSize: 16,
  },

  Height: {
    height: Dimensions.get('window').height - 210,
  },

  Icon: {
    alignSelf: 'center',
    right: 5,
  },

  Info: {
    alignItems: 'center',
    flexDirection: 'row',
    height: '100%',
    marginRight: 10,
    position: 'absolute',
    right: 0,
  },

  Left: {
    marginLeft: 10,
  },

  Margin: {
    marginLeft: 20,
  },

  Name: {
    color: Colors.Black,
    fontFamily: 'Roboto-Medium',
    fontSize: Font(16),
    paddingBottom: 3,
  },

  None: {
    display: 'none',
  },

  Padding: {
    height: 50,
  },

  Phrase: {
    color: Colors.Gray,
    fontSize: Font(15),
    paddingBottom: 3,
  },

  Remove: {
    color: Colors.BurntSienna,
    marginRight: 11,
  },

  RightButtom: {
    height: '100%',
    justifyContent: 'center',
    position: 'absolute',
    right: 15,
    top: Platform.select({
      android: 0,
      ios: Constants.IS_IPHONE_X ? 30 : 20,
    }),
    width: 50,
    zIndex: 99,
  },

  Row: {
    flexDirection: 'row',
  },

  Switch: {
    alignItems: 'center',
    height: 60,
    justifyContent: 'center',
  },

  Temperature: {
    flexDirection: 'row',
    fontSize: 24,
    position: 'absolute',
    right: 10,
  },

  Text: {
    color: Colors.Gray,
    flex: 8,
    fontSize: 15,
    paddingBottom: 3,
  },

  Title: {
    fontSize: 16,
    paddingBottom: 3,
  },

  Top: {
    marginTop: 0,
    paddingTop: 0,
  },
}): Object);
