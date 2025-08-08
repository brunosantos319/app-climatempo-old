/**
 * @author Fábio Pereira <fabio.pereira.gti@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import {StyleSheet} from 'react-native';
import Colors from '~/lib/Colors';

export default (StyleSheet.create({
  AlignCenter: {
    alignItems: 'center',
  },

  Border: {
    borderBottomColor: Colors.Gray,
    borderBottomWidth: 0.5,
    paddingBottom: 10,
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

  CityName: {
    fontSize: 16,
    fontWeight: '600',
  },

  Container: {
    alignSelf: 'center',
    backgroundColor: Colors.White,
    flex: 1,
    width: '100%',
  },

  Current: {
    marginTop: 10,
    transform: [{rotate: '0deg'}],
  },

  Geolocalization: {
    color: Colors.Gray,
    fontSize: 15,
    marginTop: 10,
  },

  Item: {
    color: Colors.Black,
    fontSize: 16,
    marginLeft: 10,
    marginTop: 5,
  },

  MarginLeft: {
    marginLeft: 15,
  },

  Near: {
    color: Colors.Gray,
    fontSize: 15,
    marginTop: 10,
  },

  Neighborhood: {
    fontSize: 16,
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
