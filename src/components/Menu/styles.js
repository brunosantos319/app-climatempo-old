/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import {StyleSheet, Platform} from 'react-native';
import Colors from '~/lib/Colors';

export default (StyleSheet.create({
  AlertAnonymous: {
    flexDirection: 'row',
    padding: 20,
  },

  AlertIcon: {
    height: 15,
    width: 15,
  },

  Arrow: {
    color: Colors.Ice,
    marginRight: 20,
  },

  Avatar: {
    backgroundColor: Colors.Black,
    borderColor: Colors.White,
    borderRadius: 100,
    borderWidth: 2,
    height: 65,
    justifyContent: 'center',
    margin: 15,
    width: 65,
  },

  Background: {
    backgroundColor: Colors.Denim,
  },

  BackgroundGray: {
    backgroundColor: Colors.Mercury,
  },

  Bar: {
    backgroundColor: Colors.Denim,
    width: '100%',
  },

  Border: {
    borderColor: Colors.Mercury,
    borderTopWidth: 1,
    marginTop: 20,
    padding: 20,
    width: '100%',
  },

  Button: {
    margin: 15,
    marginBottom: 3,
    marginLeft: 20,
  },

  Center: {
    textAlign: 'center',
  },

  Char: {
    color: 'white',
    fontSize: 40,
    textAlign: 'center',
  },

  Container: {
    backgroundColor: Colors.Denim,
  },

  ContainerLogo: {
    marginLeft: 30,
    marginRight: 30,
  },

  Cyan: {
    color: Colors.Cyan,
  },

  Disable: {
    color: Colors.Gray,
  },

  Flex: {
    flex: 1,
  },

  Font: {
    color: Colors.Black,
    fontSize: 18,
  },

  Gray: {
    color: Colors.Gray,
  },

  Image: {
    borderColor: Colors.White,
    borderRadius: 100,
    borderWidth: 2,
    flex: 1,
    height: '100%',
    margin: 15,
    maxHeight: 65,
    maxWidth: 65,
  },

  Item: {
    padding: 20,
    paddingBottom: 0,
  },

  Items: {
    backgroundColor: Colors.White,
    flex: 1,
  },

  Last: {
    marginBottom: 20,
  },

  Logo: {
    alignSelf: 'center',
    justifyContent: 'center',
  },

  Name: {
    flex: 2,
    marginTop: 30,
  },

  Nearby: {
    top: -5,
  },

  Profile: {
    bottom: 15,
    flexDirection: 'row',
    minHeight: 100,
    paddingTop: Platform.select({
      android: 0,
      ios: 50,
    }),
  },

  Row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  Separator: {
    borderColor: 'rgba(255,255,255,.3)',
    borderWidth: 0.4,
    width: '100%',
  },

  Subtitle: {
    color: Colors.Ice,
    fontSize: 15,
  },

  Text: {
    color: Colors.Ice,
    fontSize: 16,
  },

  Title: {
    color: Colors.White,
    fontSize: 20,
  },
}): Object);
