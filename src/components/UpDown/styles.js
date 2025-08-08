import {Platform, StyleSheet} from 'react-native';
import Colors from '~/lib/Colors';
import Constants from '~/config/Constants';

export default StyleSheet.create({
  Action: {
    alignSelf: 'center',
    backgroundColor: Colors.Mercury,
    borderRadius: 100,
    height: 5,
    width: 50,
  },

  Banner: {
    backgroundColor: Colors.White,
    paddingBottom: 20,
    paddingTop: 5,
  },

  Bottom: {
    backgroundColor: Colors.White,
    paddingBottom: 50,
  },

  Box: {
    backgroundColor: Colors.Opacity,
    flex: 1,
    height: 30,
    justifyContent: 'center',
    position: 'absolute',
    width: '100%',
    zIndex: 999,
  },

  Close: {
    backgroundColor: Colors.Opacity,
    height: '15%',
    width: '100%',
  },

  Container: {
    bottom: 0,
    paddingBottom: Platform.select({
      android: 55,
      ios: Constants.IS_IPHONE_X ? 85 : 55,
    }),
    position: 'absolute',
    width: '100%',
    zIndex: 9999,
  },

  ContainerLoading: {
    alignContent: 'center',
    backgroundColor: Colors.Opacity,
    height: '100%',
    justifyContent: 'center',
    position: 'absolute',
    width: '100%',
    zIndex: 9999,
  },

  Content: {
    flex: 1,
    paddingTop: 30,
  },

  Indicator: {
    backgroundColor: Colors.White,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    flex: 1,
    height: 40,
    justifyContent: 'center',
    maxHeight: 40,
    position: 'absolute',
    width: '100%',
    zIndex: 999,
  },
});
