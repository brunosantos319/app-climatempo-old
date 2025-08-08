/**
 * @author Bruno Oliveira <bruno.oliveira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import {StyleSheet, Platform} from 'react-native';
import Colors from '~/lib/Colors';
import Constants from '~/config/Constants';

export default (StyleSheet.create({
  Alert: {
    backgroundColor: Colors.Blue,
    borderRadius: 10,
    height: 15,
    marginBottom: 25,
    marginLeft: 5,
    marginRight: 5,
    width: 15,
  },

  AlignCenter: {
    alignItems: 'center',
  },

  Animated: {
    height: '100%',
    position: 'absolute',
    width: '100%',
  },

  Bold: {
    fontWeight: 'bold',
  },

  Box: {
    borderBottomColor: Colors.Gray,
    borderBottomWidth: 1,
    height: 100,
  },

  ButtonText: {
    alignSelf: 'center',
    color: Colors.White,
    fontSize: 17,
    marginRight: 15,
    textAlign: 'right',
    width: 70,
  },

  Center: {
    textAlign: 'center',
  },

  Container: {
    backgroundColor: Colors.White,
    flex: 1,
    paddingLeft: 15,
    paddingRight: 15,
  },

  Date: {
    color: Colors.Gray,
    fontSize: 14,
    marginTop: 5,
    paddingBottom: 3,
  },

  Enable: {
    alignItems: 'center',
    alignSelf: 'center',
    backgroundColor: Colors.Blue,
    borderRadius: 100,
    height: 55,
    justifyContent: 'center',
    marginBottom: 20,
    marginTop: 10,
    width: 230,
  },

  EnableText: {
    color: Colors.White,
    fontSize: 16,
    fontWeight: 'bold',
  },

  FakeShadow: {
    backgroundColor: Colors.Transparent,
    height: '100%',
    width: '100%',
    zIndex: 1,
  },

  InfoNotification: {
    alignItems: 'center',
    marginTop: 100,
    padding: 10,
  },

  JustifyCenter: {
    justifyContent: 'center',
  },

  Left: {
    marginLeft: 20,
  },

  MargiTop: {
    marginTop: 20,
  },

  Mercury: {
    backgroundColor: Colors.Mercury,
  },

  Modal: {
    backgroundColor: Colors.White,
    justifyContent: 'center',
    width: '100%',
    zIndex: 1,
  },

  ModalOpen: {
    height: 180,
    justifyContent: 'space-around',
    padding: 15,
  },

  Notification: {
    alignItems: 'center',
    borderBottomColor: Colors.Mercury,
    borderBottomWidth: 1,
    paddingBottom: 15,
    paddingTop: 15,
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

  Shadow: {
    backgroundColor: 'rgba(0,0,0,.4)',
    height: '100%',
    width: '100%',
    zIndex: 1,
  },

  Switch: {
    position: 'absolute',
    right: 0,
  },

  Text: {
    color: Colors.Gray,
    fontSize: 15,
    paddingBottom: 3,
  },

  Title: {
    color: Colors.Gray,
    fontSize: 16,
    paddingBottom: 3,
  },
}): Object);
