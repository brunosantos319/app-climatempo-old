/**
 * @author Fábio Pereira <fabio.pereira.gti@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import {Platform, StyleSheet, Dimensions} from 'react-native';
import Colors from '~/lib/Colors';
import Constants from '~/config/Constants';

const {height} = Dimensions.get('window');

export default (StyleSheet.create({
  ActiveDot: {
    bottom: Platform.select({
      android: 0,
      ios: Constants.IS_IPHONE_X ? -10 : 0,
    }),
    width: 15,
  },

  AlignItems: {
    alignItems: 'center',
  },

  Button: {
    alignItems: 'center',
    backgroundColor: Colors.Blue,
    borderRadius: 50,
    height: 50,
    justifyContent: 'center',
    marginTop: 10,
    width: 250,
  },

  ChartCard: {
    height: Platform.select({
      android: 160,
      ios: 150,
    }),
    position: 'absolute',
    top: Platform.select({
      android: height >= Constants.BREAK_POINT ? 170 : 140,
      ios: height >= Constants.BREAK_POINT ? 180 : 150,
    }),
    width: '100%',
    zIndex: 999,
  },

  Container: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
    marginHorizontal: 20,
  },

  ContainerInfos: {
    height: '60%',
    position: 'absolute',
    width: '100%',
  },

  ContainerLoading: {
    alignItems: 'center',
    backgroundColor: Colors.Opacity,
    flex: 1,
    height: '100%',
    justifyContent: 'center',
    position: 'absolute',
    width: '100%',
    zIndex: 99,
  },

  Dot: {
    bottom: Platform.select({
      android: 0,
      ios: Constants.IS_IPHONE_X ? -10 : 0,
    }),
  },

  Flex: {
    flex: 1,
  },

  IconCard: {
    height: 100,
    justifyContent: 'center',
    position: 'absolute',
    right: 15,
    width: 100,
  },

  Image: {
    width: '100%',
  },
  ImageConection: {
    alignSelf: 'center',
    resizeMode: 'contain',
  },

  InfoCard: {
    height: 70,
    left: 15,
    position: 'absolute',
    top: Platform.select({
      android: 85,
      ios: 90,
    }),
    width: 182,
  },

  InfoText: {
    color: Colors.White,
    fontSize: 16,
    marginLeft: 10,
  },

  Inset: {
    bottom: 10,
    left: 35,
    right: 35,
    top: 25,
  },

  MetaBox: {
    bottom: 0,
    overflow: 'hidden',
    position: 'absolute',
    width: '100%',
    zIndex: 999,
  },

  ProbabilityChart: {
    color: 'white',
    fontSize: 13,
    marginBottom: 26,
    marginTop: 3,
  },

  Row: {
    flexDirection: 'row',
    marginTop: 7,
  },

  Slide: {
    alignItems: 'center',
    backgroundColor: Colors.Blue,
    flex: 1,
    justifyContent: 'center',
  },

  SlideBox: {
    height: '100%',
    width: '100%',
  },

  Temperature: {
    color: Colors.White,
    fontFamily: 'OpenSans-Light',
    fontSize: 68,
    textAlign: 'center',
  },

  TemperatureCard: {
    height: 100,
    justifyContent: 'center',
    left: 15,
    position: 'absolute',
  },

  TemperatureChart: {
    color: 'white',
    fontSize: 16,
  },

  Text: {
    color: Colors.White,
    marginLeft: 10,
  },

  TextButton: {
    color: Colors.White,
    fontFamily: 'Roboto-light',
    fontSize: 14,
  },

  TextInfoAlert: {
    color: Colors.DarkGray,
    fontFamily: 'Roboto-light',
    fontSize: 14,
    marginTop: 5,
  },

  TextTitleAlert: {
    color: Colors.Black,
    fontFamily: 'Roboto-Bold',
    fontSize: 16,
    marginTop: 10,
  },

  ThermalImage: {
    height: 18,
    tintColor: Colors.White,
    width: 13,
  },

  UpdatedImage: {
    tintColor: Colors.White,
    width: 15,
  },
}): Object);
