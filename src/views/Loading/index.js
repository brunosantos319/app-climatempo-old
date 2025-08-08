/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import AsyncStorage from '@react-native-community/async-storage';
import React, {useEffect} from 'react';
import {Navigation} from 'react-native-navigation';
import {Platform} from 'react-native';
import {View, ActivityIndicator} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import DeviceInfo from 'react-native-device-info';
import JailMonkey from 'jail-monkey';

import Colors from '~/lib/Colors';
import Container from '~/components/Container';
import Hands from '~/lib/Hands';
import LocationPermission from '~/lib/Permissions/Location';
import Navigator from '~/lib/Navigation/Navigator';

import Analytics from '~/lib/Analytics';
import Anonymous from '~/assets/Json/Anonymous.json';
import CustomFonts from '~/lib/CustomFonts';
import {ActionCreators as LocationsActions} from '~/lib/Store/Ducks/Location';
import {ActionCreators as UserActions} from '~/lib/Store/Ducks/User';
import {ActionCreators as AccessActions} from '~/lib/Store/Ducks/Access';

import type {LoadingProps} from './_types';
import Styles from './styles';

const Loading = (props: LoadingProps): React$Node => {
  Navigation.mergeOptions(props.componentId, {
    sideMenu: {
      left: {
        enabled: false,
      },
    },
  });

  // Dispatch and location state
  const dispatch = useDispatch();
  const location = useSelector(state => state.location);
  const user = useSelector(state => state.user);
  const {city: actualCity} = useSelector(state => state.slide);
  const {segments} = useSelector(state => state.ads);
  const session = Boolean(
    user && user.id && user.email && user.token && user.activated,
  );

 

  // Try get permissions and set session
  useEffect((): void => {
    // Analytics
    Analytics.tracker({
    segments: segments[actualCity],
    user: user,
    view: Analytics.Screens.LOADING,
    });
    
    (async () => {
      const isAcceptedTerms = await AsyncStorage.getItem('accepted-terms');

      if (isAcceptedTerms === 'true') {
        Hands.permissions();
        Hands.init();
      }

      if (!session) {
        dispatch(UserActions.finally(Anonymous));
      } else {
        dispatch(AccessActions.set());
      }
    })();
  }, []);

  // Try get location
  useEffect(() => {
    dispatch(LocationsActions.get());
  }, [location.coords.permission]);

  // Check location and user, redirect to correct screen
  useEffect((): void => {
    (async () => {
      const isFirstAccess = await AsyncStorage.getItem('first-access');
      const isAcceptedTerms = await AsyncStorage.getItem('accepted-terms');
      const emulator = DeviceInfo.isEmulatorSync();

      const timeout = setTimeout(async () => {
        // $FlowFixMe
        if (!__DEV__ && (emulator || JailMonkey.isJailBroken())) {
          Navigator.setStackRoot(props.componentId, Navigator.views.EMULATOR);
        } else if (isFirstAccess !== 'false' || isAcceptedTerms !== 'true') {
          await AsyncStorage.setItem('first-access', 'false');
          Navigator.setStackRoot(props.componentId, Navigator.views.TERMS);
        } else {
          const coords = Boolean(
            location &&
              location.coords &&
              location.coords.latitude &&
              location.coords.longitude,
          );

          let permission = Platform.select({android: true, ios: false});
          permission = await LocationPermission();

          if (
            location.locale &&
            location.locale.id &&
            location.locale.uf !== 'ND'
          ) {
            Navigator.setStackRoot(props.componentId, Navigator.views.HOME);
          } else if (coords && location.coords.international) {
            Navigator.setStackRoot(props.componentId, Navigator.views.LOCATION);
          } else if (!permission) {
            Navigator.setStackRoot(props.componentId, Navigator.views.LOCATION);
          } else if (
            location.locale &&
            location.locale.uf &&
            location.locale.uf === 'ND'
          ) {
            Navigator.setStackRoot(props.componentId, Navigator.views.LOCATION);
          }
        }

        return () => clearTimeout(timeout);
      }, 5000);
    })();
  }, [location.locale.id]);

  return (
    <Container color={Colors.Denim}>
      <View style={Styles.Container}>
        <View style={Styles.Fonts}>
          <CustomFonts
            style={Styles.Logo}
            color={Colors.White}
            name="logo"
            size={50}
          />
          <ActivityIndicator size="large" color={Colors.White} />
        </View>
      </View>
    </Container>
  );
};

export default Loading;
