/**
 * @author F�bio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import React, {useEffect, useRef} from 'react';
import {
  Animated,
  Dimensions,
  View,
  TouchableWithoutFeedback,
  Platform,
  BackHandler,
} from 'react-native';
import {ScrollView} from 'react-native-gesture-handler';
import {useDispatch, useSelector} from 'react-redux';

import {ActionCreators as TabsActions} from '~/lib/Store/Ducks/Tabs';
import Admob, {Adunits} from '~/components/Admob';
import type {UpDownProps} from './_types';
import Styles from './styles';

let currentScroll = 0;

const adunits = {
  [0]: Adunits.NOW_STICKY,
  [1]: Adunits.TODAY_STICKY,
  [2]: Adunits.FIFTEEN_STICKY,
  [3]: Adunits.HEALTH_STICKY,
};

const UpDown = (props: UpDownProps): React$Node | null => {
  // Dispatch and location state
  const dispatch = useDispatch();
  const {current, fifteenInterstitialDisplayed} = useSelector(
    state => state.tabs,
  );

  // Local variables
  const scroll: any = useRef();

  // Animation
  const {height} = Dimensions.get('window');
  const animation = new Animated.Value(0);

  // Up gesture
  function OnSwipeUp(): void {
    const config = {duration: 300, toValue: 1, useNativeDriver: false};
    Animated.timing(animation, config).start(() => {
      currentScroll = 0;
    });
  }

  // Down gesture
  function OnSwipeDown(): void {
    const config = {duration: 300, toValue: 0, useNativeDriver: false};
    Animated.timing(animation, config).start(() => {
      currentScroll = 0;
      BackHandler.removeEventListener('hardwareBackPress');
      dispatch(TabsActions.change(-1));
    });
  }

  const size = animation.interpolate({
    inputRange: [0, 1],
    outputRange: [0, height],
  });

  // Check if need close up-down
  function onScrollDragEnd({nativeEvent}): void {
    const {velocity} = nativeEvent;
    const {y} = velocity;
    if (
      currentScroll === 0 &&
      Math.abs(y) >= Platform.select({android: 0.83, ios: 0.7})
    ) {
      OnSwipeDown();
    }
  }

  // Check scroll changes
  function onScroll({nativeEvent}): void {
    const {contentOffset} = nativeEvent;
    const {y} = contentOffset;
    currentScroll = y;
  }
  //Listener change state fifteenInterstitialDisplayed for exec animation
  useEffect(() => {
    if (current === 2 && fifteenInterstitialDisplayed) {
      OnSwipeUp();
    }
  }, [fifteenInterstitialDisplayed]);

  // Listener for current tabs changes
  useEffect(() => {
    current >= 0 ? OnSwipeUp() : OnSwipeDown();

    // Load interstitial once by user session
    if (current === 2 && !fifteenInterstitialDisplayed) {
      const interstitialCallback = () => dispatch(TabsActions.interstitial());
      Admob.InterstitialShow(interstitialCallback);
    }
  }, [current]);

  // Handle Android back handler click
  useEffect(() => {
    BackHandler.addEventListener('hardwareBackPress', () => {
      if (current !== -1) {
        OnSwipeDown();
        return true;
      }
    });

    // Remove listener
    return () => {
      BackHandler.removeEventListener('hardwareBackPress');
    };
  }, [current]);

  // Loading Interstitial
  useEffect(() => {
    Admob.InterstitialLoad(Adunits.FIFTEEN_INTERSTITIAL, props.segments || {});
  }, []);

  if (current !== -1 && props.elements && props.elements[current]) {
    return (
      <Animated.View
        key={`up-down-modal-${current}`}
        style={[Styles.Container, {height: size}]}>
        <TouchableWithoutFeedback onPress={OnSwipeDown}>
          <View style={Styles.Close} />
        </TouchableWithoutFeedback>
        <View style={Styles.Content}>
          <TouchableWithoutFeedback onPress={OnSwipeDown}>
            <View style={Styles.Box}>
              <View style={Styles.Indicator}>
                <View style={Styles.Action} />
              </View>
            </View>
          </TouchableWithoutFeedback>
          <View style={Styles.Banner}>
            {Admob.AdaptiveBanner(adunits[current], props.segments || {})}
          </View>
          <ScrollView
            contentContainerStyle={Styles.Bottom}
            ref={scroll}
            scrollEventThrottle={1}
            showsVerticalScrollIndicator={false}
            bounces={false}
            onScrollEndDrag={onScrollDragEnd}
            onScroll={onScroll}>
            {props.elements[current]}
          </ScrollView>
        </View>
      </Animated.View>
    );
  }

  return null;
};

export default UpDown;
