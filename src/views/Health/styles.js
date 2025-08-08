/**
 * @author Bruno <bruno.oliveira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import {StyleSheet, Dimensions} from 'react-native';
import Colors from '~/lib/Colors';
import Fonts from '~/lib/DynamicFonts';

const {height, width} = Dimensions.get('window');

export default (StyleSheet.create({
  Arrow: {
    alignItems: 'center',
    backgroundColor: Colors.Mercury,
    borderRadius: 8,
    height: 25,
    justifyContent: 'center',
    position: 'absolute',
    right: 0,
    width: 25,
  },

  Attention: {
    color: 'gray',
    fontSize: 15,
    position: 'absolute',
    right: 40,
  },

  Block: {
    flexDirection: 'row',
    height: 60,
    marginTop: 10,
  },

  Border: {
    borderBottomWidth: 0.5,
    borderColor: Colors.Mercury,
    paddingBottom: 15,
  },

  Box: {
    flex: 1,
    marginBottom: 40,
    paddingLeft: 20,
    paddingRight: 20,
  },

  Center: {
    textAlign: 'center',
  },

  CircleDate: {
    alignItems: 'center',
    backgroundColor: Colors.Mercury,
    borderRadius: 15,
    height: 25,
    justifyContent: 'center',
    maxWidth: 60,
    width: '20%',
  },

  Container: {
    backgroundColor: Colors.White,
    flex: 1,
    minHeight: (height / 100) * 75,
  },

  ContainerDay: {
    alignItems: 'center',
    borderBottomWidth: 0.5,
    borderColor: Colors.Mercury,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingBottom: 10,
    paddingTop: 10,
  },

  ContainerText: {
    marginBottom: 20,
    marginTop: 10,
    paddingLeft: 10,
    paddingRight: 10,
  },

  CurrentDate: {
    color: 'gray',
    fontSize: 16,
    marginBottom: 5,
    marginTop: 15,
  },

  FirstPhrase: {
    color: 'gray',
    fontSize: 16,
    lineHeight: 22,
  },

  Flex1: {
    flex: 1,
  },

  Flex4: {
    flex: 4,
  },

  Flex5: {
    flex: 5,
  },

  FontSize16: {
    fontFamily: 'Roboto-Medium',
    fontSize: 16,
  },

  FontSize25: {
    fontSize: width > 500 ? 25 : Fonts(25),
    marginBottom: 5,
  },

  Gray: {
    color: Colors.Gray,
  },

  Info: {
    color: Colors.Gray,
    fontSize: width > 500 ? 14 : Fonts(14),
    textAlign: 'center',
  },

  MarginBottom: {
    marginBottom: 5,
  },

  MarginTop: {
    marginTop: 10,
  },

  Registers: {
    color: Colors.Gray,
    fontSize: 15,
    paddingTop: 15,
  },

  Row: {
    alignItems: 'center',
    flexDirection: 'row',
    marginTop: 10,
  },

  SecondPhrase: {
    color: 'gray',
    fontSize: 12,
    marginTop: 10,
  },

  Size: {
    fontSize: width > 500 ? 13 : Fonts(13),
  },

  Space: {
    maxWidth: 60,
    width: '20%',
  },

  Text: {
    marginBottom: 30,
    marginTop: 15,
  },

  Title: {
    bottom: 0,
    flex: 4,
    flexDirection: 'row',
    position: 'absolute',
  },

  Transform: {
    transform: [{rotate: '90deg'}],
  },

  Type: {
    fontSize: 16,
    marginLeft: 5,
  },

  VariablesContainer: {
    marginLeft: 10,
  },
}): Object);
