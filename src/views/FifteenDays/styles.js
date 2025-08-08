/**
 * @author Fábio Pereira <fabio.pereira.gti@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import {StyleSheet, Dimensions} from 'react-native';
import Colors from '~/lib/Colors';
import Fonts from '~/lib/DynamicFonts';

const {height, width} = Dimensions.get('window');

export default (StyleSheet.create({
  Alabaster: {
    backgroundColor: Colors.Alabaster,
  },

  AlignItems: {
    alignItems: 'center',
  },

  Arrow: {
    alignItems: 'center',
    backgroundColor: Colors.Mercury,
    borderRadius: 8,
    height: 25,
    justifyContent: 'center',
    position: 'absolute',
    right: 10,
    width: 25,
  },

  Border: {
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 8,
    borderBottomWidth: 0.5,
    borderColor: Colors.Mercury,
    borderLeftWidth: 1,
    borderRightWidth: 1,
  },

  BorderBottom: {
    borderBottomWidth: 0.5,
  },

  BorderTop: {
    borderWidth: 1,
  },

  Box: {
    flex: 10,
    marginBottom: 40,
    paddingLeft: 20,
    paddingRight: 20,
  },

  City: {
    alignItems: 'center',
    flexDirection: 'row',
    paddingBottom: 3,
  },

  CityName: {
    fontSize: width > 500 ? 25 : Fonts(25),
  },

  ColorBlue: {
    color: Colors.Blue,
  },

  Container: {
    backgroundColor: Colors.White,
    minHeight: (height / 100) * 75,
    textAlign: 'center',
    width: '100%',
  },

  Content: {
    padding: 10,
  },

  Day: {
    fontSize: width > 500 ? 18 : Fonts(18),
  },

  DayByMonth: {
    color: Colors.Gray,
    fontSize: 15,
    marginLeft: 10,
  },

  Flex1: {
    flex: 1,
  },

  Flex1ahalf: {
    flex: 1.5,
  },

  Flex2: {
    flex: 2,
  },

  Flex5: {
    flex: 5,
  },

  FontSize12: {
    fontSize: 12,
  },

  Forecast: {
    alignSelf: 'center',
    color: Colors.DoveGray,
    fontSize: 15,
    marginBottom: 15,
    textAlign: 'center',
    width: '90%',
  },

  Gray: {
    color: Colors.Gray,
  },

  Header: {
    alignItems: 'center',
    borderBottomWidth: 0,
    borderColor: Colors.Mercury,
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
    height: 55,
    width: '100%',
  },

  Image: {
    marginLeft: 5,
    marginRight: 5,
  },

  InfoText: {
    color: Colors.Gray,
    textAlign: 'center',
    width: '100%',
  },

  InfosHeader: {
    alignItems: 'center',
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-around',
  },

  InfosItem: {
    alignItems: 'center',
    flex: 1,
  },

  JustifyCenter: {
    justifyContent: 'center',
  },

  Left10: {
    left: 10,
  },

  List: {
    position: 'absolute',
    right: 0,
  },

  Margin: {
    marginBottom: 10,
  },

  MarginAd: {
    marginBottom: 60,
  },

  MarginLeft: {
    marginLeft: 10,
  },

  MarginTop: {
    marginTop: 10,
  },

  None: {
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
    borderBottomWidth: 0,
    height: 80,
  },

  Padding: {
    padding: 20,
  },

  Row: {
    flexDirection: 'row',
  },

  Sun: {
    color: Colors.Gray,
    flexDirection: 'row',
    fontSize: 12,
    position: 'absolute',
    right: 50,
  },

  SunText: {
    color: Colors.Gray,
    fontSize: width > 500 ? 13 : Fonts(13),
  },

  Text: {
    color: Colors.Gray,
    fontSize: 15,
  },

  Title: {
    color: Colors.Gray,
    fontSize: 15,
    paddingBottom: 3,
  },

  Transform: {
    transform: [{rotate: '90deg'}],
  },
}): Object);
