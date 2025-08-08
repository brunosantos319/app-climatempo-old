/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import React, {useEffect, useMemo} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {Navigation} from 'react-native-navigation';
import useTimeout from '~/lib/Timeout';
import {copilot} from 'react-native-copilot';
import {Platform, PixelRatio, View, Text, Image} from 'react-native';
import AsyncStorage from '@react-native-community/async-storage';

import Swiper from './swiper';
import type {HomeProps} from './_types';

import CustomBar from '~/components/CustomBar';
import Sponsor from '~/components/SponsorMessaging';
import Alerts from '~/components/AlertsMessaging';
import Update from '~/components/CheckUpdate';
import String from '~/lib/String';
import {IsAnonymous} from '~/lib/Anonymous';
import Analytics from '~/lib/Analytics';
import Gradients from '~/lib/Gradients';
import {translate} from '~/lib/I18n';
import Navigator from '~/lib/Navigation/Navigator';
import Images from '~/lib/Images';

import Tour from '~/components/Tour/tooltip';
import BottomTabs from '~/components/BottomTabs';
import Shortcut from '~/components/Shortcut';
import CustomBarFavorites from '~/components/CustomBarFavorites';
import UpDown from '~/components/UpDown';
import Now from '~/views/Now';
import Health from '~/views/Health';
import Today from '~/views/Today';
import FifteenDays from '~/views/FifteenDays';

import {ActionCreators as LocationActions} from '~/lib/Store/Ducks/Location';
import {ActionCreators as LocalesActions} from '~/lib/Store/Ducks/Locales';
import {ActionCreators as SlidesActions} from '~/lib/Store/Ducks/Slide';
import {ActionCreators as UserActions} from '~/lib/Store/Ducks/User';
import Constants from '~/config/Constants';
import Styles from './styles';

const Home = (props: HomeProps): React$Node => {
  // Disable top bar
  Navigation.mergeOptions(props.componentId, {
    sideMenu: {
      left: {
        enabled: false,
      },
    },
    topBar: {
      visible: false,
    },
  });

  const dispatch = useDispatch();
  const user = useSelector(state => state.user);
  const {cities} = useSelector(state => state.now);
  const {city} = useSelector(state => state.slide);
  const {segments} = useSelector(state => state.ads);
  const {locale} = useSelector(state => state.location);


  // Title bar
  const title =
    cities &&
    city &&
    Object.keys(cities).length &&
    cities[city] &&
    cities[city].city &&
    cities[city].uf
      ? `${String.Size(cities[city].city, 16)}, ${cities[city].uf}`
      : '';

  // Color title
  const color =
    cities &&
    city &&
    Object.keys(cities).length &&
    cities[city] &&
    cities[city].icon
      ? Gradients.bar[cities[city].icon]
      : Gradients.bar['1'];

  // Get info about ad segments
  const params = useMemo(() => {
    return city && segments && Object.keys(segments).length && segments[city]
      ? segments[city]
      : null;
  }, [city]);

  function BottomActions() {
    return [
      <Now componentId={props.componentId} isModal={props.isModal} />,
      <Today componentId={props.componentId} isModal={props.isModal} />,
      <FifteenDays componentId={props.componentId} isModal={props.isModal} />,
      <Health componentId={props.componentId} isModal={props.isModal} />,
    ];
  }

  // Change status bar color
  const timeoutColor = useTimeout(() => {
    Navigation.mergeOptions(props.componentId, {
      navigationBar: {backgroundColor: color},
      statusBar: {backgroundColor: color},
    });
  }, 50);

  // Watch redux user changes
  const timeoutUser = useTimeout(
    () => Navigator.setStackRoot(props.componentId, Navigator.views.INDEX),
    500,
  );

  useEffect(() => {
    user && !user.id && !user.email && !user.name && !user.token
      ? timeoutUser.start()
      : null;
  }, [user]);

  useEffect(() => timeoutColor.start(), [color]);

  // Check if need to show tour
  const timeoutTour = useTimeout(() => {
    (async () => {
      try {
        const started = await AsyncStorage.getItem('@tour');
        started !== 'true' ? props.start() : null;
      } catch (e) {}
    })();
  }, 3000);

  // Call once
  useEffect(() => {
    dispatch(LocationActions.geocoding());
    dispatch(LocalesActions.get());

    // Set localized city as default slide
    dispatch(SlidesActions.city(Number(Object.keys(cities)[0])));
    dispatch(SlidesActions.index(0));

    // set property user locale in analytics
    Analytics.setUserProperty('city', locale.name, user);
    Analytics.setUserProperty('state', locale.uf, user);

    // Loading Interstitial

    // Get and sync fcm token
    (async () => {
      try {
        if (!IsAnonymous(user.email)) {
          dispatch(UserActions.fcm());
        }
      } catch (e) {}
    })();

    timeoutTour.start();

    // Save when tour is finished
    props.copilotEvents.on('stop', () => {
      (async () => {
        try {
          await AsyncStorage.setItem('@tour', 'true');
        } catch (e) {}
      })();
    });
    // Prevent memory leak
    return () => {
      props.copilotEvents.off('stop');
    };
  }, []);

  useEffect(()=>{
     // Analytics
    Analytics.tracker({
    segments: segments[city],
    user: user,
    view: Analytics.Screens.HOME,
    });
  },[])

  return (
    <React.Fragment>
      {Object.keys(cities).length > 0 ? (
        <>
          <CustomBar
            {...copilot}
            color={color}
            componentId={props.componentId}
            key={city}
            title={title}
          />
          <Swiper {...copilot} componentId={props.componentId} />
          <Shortcut componentId={props.componentId} />
          <CustomBarFavorites componentId={props.componentId} />
          <UpDown
            elements={BottomActions()}
            segments={params}
            localeId={city}
          />
          <BottomTabs {...copilot} componentId={props.componentId} />
          <Sponsor />
          <Alerts />
          <Update />
        </>
      ) : (
        <View style={Styles.Container}>
          <Image source={Images.NoConection} style={Styles.ImageConection} />
          <Text style={Styles.TextTitleAlert}>{translate('no-conection')}</Text>
          <Text style={Styles.TextInfoAlert}>
            {translate('offline-message')}
          </Text>
        </View>
      )}
    </React.Fragment>
  );
};

export default (copilot({
  fnOffset: order => {
    if (Platform.OS === 'android') {
      return PixelRatio.get() * 13;
    }

    if (order === 4) {
      return Constants.IS_IPHONE_X ? Constants.BAR_HEIGHT : 0;
    }

    return 0;
  },
  labels: {
    finish: translate('finish'),
    next: translate('next'),
    previous: translate('previous'),
    skip: translate('skip'),
  },
  stepNumberComponent: () => null,
  tooltipComponent: Tour,
})(Home): Object);
