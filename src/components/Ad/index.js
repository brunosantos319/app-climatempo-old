/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import React, {useEffect, useMemo, useState} from 'react';
import {Animated, View, TouchableOpacity} from 'react-native';
import {BannerAd} from '@react-native-firebase/admob';
import {useSelector, useDispatch} from 'react-redux';
import Icon from 'react-native-vector-icons/MaterialIcons';

import Constants from '~/config/Constants';
import AdAdpaterHOC from '~/components/AdAdapterHOC';
import {Adunits} from '~/components/Admob';
import Logger from '~/lib/Logger';
import Colors from '~/lib/Colors';
import {ActionCreators as ActionsAds} from '~/lib/Store/Ducks/Ads';

import Styles from './styles';
import type {Props} from './_types';

const Ad = (props: Props): React$Node => {
  const dispatch = useDispatch();
  const ads = useSelector(state => state.ads);
  const [existAd, setExistAd] = useState(false);

  const hasAd =
    ads &&
    ads.cities &&
    Object.hasOwnProperty.call(ads.cities, props.localeId) &&
    ads.cities[props.localeId];

  const children = useMemo(
    () => new Animated.Value(hasAd ? 0 : props.childrenHeight),
    [hasAd],
  );

  const ad = useMemo(
    () => new Animated.Value(hasAd ? Constants.AD_HEIGHT : 0),
    [hasAd],
  );

  const arrow = useMemo(() => new Animated.Value(hasAd ? 0 : 1), [hasAd]);

  function AnimationUp() {
    const configAd = {
      duration: 300,
      toValue: Constants.AD_HEIGHT,
      useNativeDriver: false,
    };
    const configChildren = {
      duration: 300,
      toValue: 0,
      useNativeDriver: false,
    };
    const configArrow = {duration: 300, toValue: 0, useNativeDriver: false};

    Animated.parallel([
      Animated.timing(children, configChildren),
      Animated.timing(ad, configAd),
      Animated.timing(arrow, configArrow),
    ]).start(() => {
      dispatch(ActionsAds.change(props.localeId, true));
    });
  }

  function AnimationDown() {
    const configAd = {duration: 300, toValue: 0, useNativeDriver: false};
    const configChildren = {
      duration: 300,
      toValue: props.childrenHeight,
      useNativeDriver: false,
    };
    const configArrow = {duration: 300, toValue: 1, useNativeDriver: false};

    Animated.parallel([
      Animated.timing(ad, configAd),
      Animated.timing(children, configChildren),
      Animated.timing(arrow, configArrow),
    ]).start(() => {
      dispatch(ActionsAds.change(props.localeId, false));
    });
  }

  function Fail(e) {
    Logger.log('========== FAIL ==========');
    Logger.log('😭 ~>', e);
    Logger.log('==========================');
    dispatch(ActionsAds.change(props.localeId, false));
  }

  function Left() {
    Logger.log('========== LEFT ==========');
    Logger.log('🤑 ~>', new Date());
    Logger.log('==========================');
  }

  function Loaded() {
    setExistAd(true);
    Logger.log('========== LOADED ==========');
    Logger.log('🥳 ~>', new Date());
    Logger.log('============================');
    dispatch(ActionsAds.change(props.localeId, true));
  }

  function Close() {
    AnimationDown();
  }

  function Open() {
    AnimationUp();
  }

  function ArrowAd(): React$Node | null {
    if (existAd) {
      return (
        <TouchableOpacity onPress={hasAd ? Close : Open} style={Styles.Close}>
          <View style={Styles.X}>
            <Animated.Text style={{transform: [{rotate}]}}>
              <Icon name="keyboard-arrow-down" color={Colors.Denim} size={25} />
            </Animated.Text>
          </View>
        </TouchableOpacity>
      );
    }

    return null;
  }

  useEffect((): void => {
    hasAd ? AnimationUp() : null;
  });

  const rotate = arrow.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '180deg'],
  });

  return (
    <React.Fragment>
      {AdAdpaterHOC(
        <Animated.View style={[props.childrenStyle, {height: children}]}>
          {props.children}
        </Animated.View>,
        props.small,
      )}
      {AdAdpaterHOC(
        <View style={Styles.Container}>
          {ArrowAd()}
          <Animated.View style={[Styles.AlignCenter, {height: ad}]}>
            <BannerAd
              size={'540x233'}
              unitId={Adunits.HOME_BG}
              onAdFailedToLoad={Fail}
              onAdLeftApplication={Left}
              onAdLoaded={Loaded}
              requestOptions={{networkExtras: props.segments}}
            />
          </Animated.View>
        </View>,
        props.small,
      )}
    </React.Fragment>
  );
};

export default Ad;
