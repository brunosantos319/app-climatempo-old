/**
 * @author Bruno Oliveira <bruno.oliveira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */

import {StyleSheet} from 'react-native';
import Colors from '~/lib/Colors';
import Constants from '~/config/Constants';

export default (StyleSheet.create({
  Absolute: {
    position: 'absolute',
  },

  Add: {
    color: Colors.Denim,
    fontSize: 15,
    marginTop: 30,
  },

  AlignCenter: {
    alignItems: 'center',
  },

  Arrow: {
    color: Colors.Lochmara,
  },

  Box: {
    height: '100%',
    marginTop: 10,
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

  Circle: {
    alignItems: 'center',
    backgroundColor: Colors.Alabaster,
    borderRadius: 40,
    height: 40,
    justifyContent: 'center',
    position: 'absolute',
    right: 10,
    width: 40,
  },

  CityName: {
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 10,
  },

  Close: {
    backgroundColor: Colors.Opacity,
    flex: 1,
    position: 'relative',
    width: '100%',
  },

  Container: {
    flex: 1,
    flexDirection: 'column',
    height: '100%',
    marginTop: Constants.BAR_HEIGHT,
    position: 'absolute',
    width: '100%',
  },

  ContainerContent: {
    paddingLeft: 20,
    paddingRight: 20,
    paddingTop: 5,
  },

  ContainerFavorites: {
    alignItems: 'center',
    flexDirection: 'row',
    marginBottom: 8,
    marginTop: 8,
  },

  Content: {
    backgroundColor: Colors.White,
    maxHeight: '70%',
    paddingBottom: 50,
  },

  Current: {
    marginLeft: 10,
    transform: [{rotate: '0deg'}],
  },

  Edit: {
    alignItems: 'center',
    flexDirection: 'row',
    marginTop: 30,
    position: 'absolute',
    right: 10,
  },

  EditIcon: {
    color: Colors.Denim,
    marginRight: 5,
  },

  EditText: {
    color: Colors.Denim,
  },

  Favorites: {
    color: Colors.Gray,
    fontSize: 15,
    marginTop: 30,
  },

  Geolocalization: {
    color: Colors.Gray,
    fontSize: 15,
    marginTop: 15,
  },

  Item: {
    color: Colors.Black,
    fontSize: 16,
    marginLeft: 10,
    marginTop: 5,
  },

  ListCityName: {
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 0,
  },

  MarginBottom: {
    marginBottom: 15,
  },

  MarginLeft: {
    marginLeft: 15,
  },

  MarginLeft10: {
    marginLeft: 10,
  },

  Near: {
    color: Colors.Gray,
    fontSize: 15,
    marginTop: 10,
  },

  Neighborhood: {
    fontSize: 16,
  },

  Right: {
    right: 10,
  },

  Row: {
    flexDirection: 'row',
  },

  Search: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    width: '100%',
  },

  SearchIcon: {
    color: Colors.Gray,
    position: 'absolute',
    right: 25,
    top: 35,
    transform: [{scaleX: -1}],
    zIndex: 9,
  },

  Street: {
    color: Colors.Gray,
    fontSize: 14,
  },

  Top: {
    marginTop: 10,
  },

  Top5: {
    top: 5,
  },

  Width: {
    width: '100%',
  },
}): Object);
