/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import React, {useEffect} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import useTimeout from '~/lib/Timeout';
import {
  View,
  Text,
  TouchableOpacity,
  Platform,
  Linking,
  Dimensions,
  Image,
  ScrollView,
} from 'react-native';
import AsyncStorage from '@react-native-community/async-storage';
import {Navigation} from 'react-native-navigation';
import Icon from 'react-native-vector-icons/Ionicons';

import {MenuEvents, ReportsEvents} from '~/lib/Analytics';
import {translate} from '~/lib/I18n';
import Google from '~/lib/Google';
import Facebook from '~/lib/Facebook';
import Logger from '~/lib/Logger';
import Images from '~/lib/Images';
import Vectors from '~/lib/Vectors';
import String from '~/lib/String';
import Constants from '~/config/Constants';
import Navigator from '~/lib/Navigation/Navigator';
import ImageBase64 from '~/components/ImageBase64';
import Anonymous, {IsAnonymous} from '~/lib/Anonymous';
import {ActionCreators as ImageActions} from '~/lib/Store/Ducks/Image';
import {ActionCreators as UserActions} from '~/lib/Store/Ducks/User';

import type {MenuProps} from './_types';
import Styles from './styles';

const Menu = (props: MenuProps): React$Node => {
  // local variable
  const {width} = Dimensions.get('window');

  // Dispatch and location state
  const dispatch = useDispatch();
  const image = useSelector(state => state.image);
  const user = useSelector(state => state.user);
  const isAnonymous = IsAnonymous(user.email);
  const userName = `${String.Size(user.name, width >= 800 ? 15 : 10)}`;
  const Logo = Vectors.Gray_logo;

  // Close menu
  function CloseMenu() {
    Navigation.mergeOptions(props.componentId, {
      layout: {
        orientation: ['portrait'],
      },
      sideMenu: {
        left: {
          enabled: false,
          visible: false,
        },
      },
    });

    MenuEvents.ArrowCloseMenu();
  }

  // Go to profile
  function Profile(): void {
    CloseMenu();
    Navigator.modal(props.componentId, Navigator.views.PROFILE);
  }

  // Go to config
  function Config(): void {
    MenuEvents.EventOpenConfig();
    CloseMenu();
    Navigator.modal(props.componentId, Navigator.views.CONFIG);
  }

  // Make app logout
  const timeout = useTimeout(async () => {
    try {
      dispatch(UserActions.clear());
      const tour = await AsyncStorage.getItem('@tour');
      await AsyncStorage.clear();
      AsyncStorage.setItem('@tour', tour || 'false');
    } catch (e) {
      Logger.log('Component -> Menu -> Clean Storage:', e);
    }
  }, 500);

  async function Logout(): Promise<void> {
    CloseMenu();
    isAnonymous ? MenuEvents.LoginOnMenu() : MenuEvents.LogoutOnMenu();
    try {
      timeout.start();
    } catch (e) {
      Logger.log('Component -> Menu -> Logout:', e);
    } finally {
      await Facebook.logout();
      await Google.logout();
    }
  }

  // Go to favorites locales
  function Favorites(): void {
    MenuEvents.EventFavorites();
    CloseMenu();
    Navigator.modal(props.componentId, Navigator.views.FAVORITES);
  }

  // Go to Map
  async function Maps(): void {
    try {
      MenuEvents.EventMaps();
      CloseMenu();
      const link = Platform.select({
        android:
          'https://www.climatempo.com.br/mapas?utm_source=app-climatempo&utm_medium=productui&utm_campaign=internal-androidapp-navigation&utm_content=mainmenu-item',
        ios: 'https://www.climatempo.com.br/mapas?utm_source=app-climatempo&utm_medium=productui&utm_campaign=internal-iosapp-navigation&utm_content=mainmenu-item',
      });
      await Linking.openURL(link);
    } catch (error) {
      Logger.log('Components -> Menu -> Maps: ', error);
    }
    //Navigator.modal(props.componentId, Navigator.views.MAP);
  }

  // Go to Podcasts
  async function Podcasts(): void {
    try {
      MenuEvents.EventPodcasts();
      CloseMenu();
      const link = Platform.select({
        android:
          'https://www.climatempo.com.br/podcasts?utm_source=app-climatempo&utm_medium=productui&utm_campaign=internal-androidapp-navigation&utm_content=mainmenu-item',
        ios: 'https://www.climatempo.com.br/podcasts?utm_source=app-climatempo&utm_medium=productui&utm_campaign=internal-iosapp-navigation&utm_content=mainmenu-item',
      });
      await Linking.openURL(link);
    } catch (error) {
      Logger.log('Components -> Menu -> Podcasts: ', error);
    }
    //Navigator.modal(props.componentId, Navigator.views.PODCASTS);
  }

  // Go to Rain Reports
  function Report(): void {
    ReportsEvents.EventReport();
    CloseMenu();
    Navigator.modal(props.componentId, Navigator.views.REPORTS);
  }

  // Go to Terms
  function Terms(): void {
    CloseMenu();
    Navigator.modal(props.componentId, Navigator.views.CONDITION);
  }

  // Go to Flooding
  async function Flooding(): Promise<void> {
    try {
      MenuEvents.EventFlooding();
      CloseMenu();
      await Linking.openURL(Constants.PEDAGUA_URL);
    } catch (error) {
      Logger.log('Components -> Menu -> Flooding: ', error);
    }
  }

  // Vote on app in store
  async function Vote(): Promise<void> {
    try {
      MenuEvents.EventVote();
      CloseMenu();
      const link = Platform.select({
        android: Constants.GOOGLE_STORE,
        ios: Constants.APPLE_STORE,
      });

      await Linking.openURL(link);
    } catch (error) {
      Logger.log('Components -> Menu -> Vote: ', error);
    }
  }

  // Render avatar
  function Avatar(name = null): React$Node {
    if (image && image.data && image.mime) {
      return (
        <ImageBase64
          style={Styles.Image}
          mime={image.mime}
          data={image.data}
          resizeMode="cover"
        />
      );
    } else if (name) {
      return (
        <View
          style={
            !isAnonymous
              ? Styles.Avatar
              : [Styles.Avatar, Styles.BackgroundGray]
          }>
          <Text style={!isAnonymous ? Styles.Char : [Styles.Char, Styles.Gray]}>
            {name.charAt(0).toUpperCase()}
          </Text>
        </View>
      );
    }

    return (
      <View style={[Styles.Avatar]}>
        <Text style={Styles.Char}>A</Text>
      </View>
    );
  }

  // Render profile options
  function ProfileOptions(): React$Node {
    if (isAnonymous) {
      return (
        <View style={Styles.AlertAnonymous}>
          <Image style={Styles.AlertIcon} source={Images.Alert} />
          <Text style={[Styles.Text, Styles.Center]}>
            {translate('alert-anonymous-login')}
          </Text>
        </View>
      );
    }

    return (
      <View>
        <TouchableOpacity
          onPress={Anonymous(user.email, Profile, props.componentId)}
          style={Styles.Button}>
          <Text style={Styles.Text}>{translate('my-profile')}</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={Anonymous(user.email, Config, props.componentId)}
          style={[Styles.Button, Styles.Last]}>
          <Text style={Styles.Text}>{translate('config')}</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // Render menu options
  function MenuOptions(): React$Node | null {
    if (isAnonymous) {
      return (
        <View>
          <TouchableOpacity
            onPress={Anonymous(user.email, Favorites, props.componentId)}
            style={Styles.Item}>
            <Text style={[Styles.Font, Styles.Disable]}>
              {translate('favorites-locales')}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={Maps} style={Styles.Item}>
            <Text style={Styles.Font}>{translate('maps')}</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={Podcasts} style={Styles.Item}>
            <Text style={Styles.Font}>Podcasts</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={Anonymous(user.email, Report, props.componentId)}
            style={Styles.Item}>
            <Text style={[Styles.Font, Styles.Disable]}>
              {translate('report-rain')}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={Flooding} style={Styles.Item}>
            <Text style={Styles.Font}>{translate('flooding')}</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={Anonymous(user.email, Vote, props.componentId)}
            style={Styles.Item}>
            <Text style={Styles.Font}>{translate('vote')}</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={Terms} style={Styles.Item}>
            <Text style={Styles.Font}>{translate('terms-and-conditions')}</Text>
          </TouchableOpacity>
        </View>
      );
    }

    return (
      <View>
        <TouchableOpacity
          onPress={Anonymous(user.email, Favorites, props.componentId)}
          style={Styles.Item}>
          <Text style={Styles.Font}>{translate('favorites-locales')}</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={Maps} style={Styles.Item}>
          <Text style={Styles.Font}>{translate('maps')}</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={Podcasts} style={Styles.Item}>
          <Text style={Styles.Font}>Podcasts</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={Report} style={Styles.Item}>
          <Text style={Styles.Font}>{translate('report-rain')}</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={Flooding} style={Styles.Item}>
          <Text style={Styles.Font}>{translate('flooding')}</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={Vote} style={Styles.Item}>
          <Text style={Styles.Font}>{translate('vote')}</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={Terms} style={Styles.Item}>
          <Text style={Styles.Font}>{translate('terms-and-conditions')}</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // Call at least once
  useEffect((): void => {
    dispatch(ImageActions.get());
    CloseMenu();
  }, []);

  return (
    <React.Fragment>
      <View style={Styles.Container}>
        <View style={Styles.Profile}>
          {Avatar(user.name)}
          <View style={Styles.Name}>
            <View style={Styles.Row}>
              <Text style={Styles.Title}>{userName}</Text>
              <TouchableOpacity onPress={CloseMenu}>
                <Icon name="md-arrow-back" size={30} style={Styles.Arrow} />
              </TouchableOpacity>
            </View>
            <TouchableOpacity onPress={Logout}>
              <Text style={[Styles.Text, Styles.Cyan, Styles.Nearby]}>
                {translate(isAnonymous ? 'log-in' : 'log-out')}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
        <View style={Styles.Separator} />
        {ProfileOptions()}
      </View>
      <ScrollView style={Styles.Items}>
        {MenuOptions()}
        <View style={Styles.ContainerLogo}>
          <View style={Styles.Border}>
            <Logo style={Styles.Logo} />
          </View>
        </View>
      </ScrollView>
    </React.Fragment>
  );
};

export default Menu;
