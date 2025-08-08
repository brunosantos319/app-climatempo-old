/**
 * @author Fábio Pereira <fabio.pereira.gti@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import React, {useRef, useEffect} from 'react';
import Swiper from 'react-native-swiper';
import {Navigation} from 'react-native-navigation';
import {useDispatch, useSelector} from 'react-redux';
import {View, Dimensions} from 'react-native';

import Chart from '~/components/HourlyChart';
import Slide from './slide';
import Styles from './styles';

import Colors from '~/lib/Colors';
import {ActionCreators as SlidesActions} from '~/lib/Store/Ducks/Slide';
import {ActionCreators as MenuActions} from '~/lib/Store/Ducks/Menu';

import Ad from '~/components/Ad';
import Constants from '~/config/Constants';

const {height} = Dimensions.get('window');

export default (props: any): React$Node => {
  Navigation.mergeOptions(props.componentId, {
    sideMenu: {
      left: {
        enabled: false,
      },
    },
  });

  const dispatch = useDispatch();

  // Get data from store
  const {locale} = useSelector(state => state.location);
  const {index, next} = useSelector(state => state.slide);
  const favorites = useSelector(state => state.locales);
  const now = useSelector(state => state.now);
  const hourly = useSelector(state => state.hourly);
  const {segments} = useSelector(state => state.ads);
  const temporary = useSelector(state => state.temporary);

  // Merge data form differents stores
  const set = new Set(
    [locale.id, ...favorites.cities, ...temporary.cities].filter(i => i),
  );
  const cities = Array.from(set);
  const length = cities.length - 1;

  // Local variables
  const swiper: any = useRef(null);

  // Listener touch events on slides
  function Resize(): void {
    dispatch(MenuActions.set(false));
    swiper.current.scrollBy(-1, true);
  }

  // Render slides
  function Slides(list): React$Node {
    return list.map(localeId => {
      // Get info about ad segments
      const params =
        localeId &&
        segments &&
        Object.keys(segments).length &&
        segments[localeId]
          ? segments[localeId]
          : null;

      const data =
        localeId && now && now.cities && now.cities[localeId]
          ? {...now.cities[localeId], localeId}
          : {
              date: '--',
              icon: '1',
              localeId,
              shortPhrase: '--',
              temperatureNow: '--',
              thermalSensation: '--',
            };

      const temperature =
        hourly &&
        localeId &&
        hourly.temperature &&
        hourly.temperature[localeId] &&
        hourly.temperature[localeId].data
          ? hourly.temperature[localeId].data
          : [];

      return (
        <View style={Styles.Flex} key={localeId}>
          <Slide city={data} segments={params || {}} />
          {height >= Constants.MIN_SCREEN_SIZE ? (
            <View style={Styles.ChartCard}>
              <Chart temperature={temperature} />
            </View>
          ) : (
            <Ad
              localeId={localeId}
              childrenStyle={Styles.ChartCard}
              childrenHeight={Constants.AD_HEIGHT}
              segments={params || {}}
              small={true}>
              <Chart temperature={temperature} />
            </Ad>
          )}
        </View>
      );
    });
  }

  // Called when position changed
  function Callback(position) {
    dispatch(MenuActions.set(false));
    dispatch(SlidesActions.city(cities[position]));
    dispatch(SlidesActions.index(position));
  }

  // updated at when slides size changes
  useEffect(() => {
    if (index >= length) {
      Resize();
    }
  }, [length]);

  // slide updated by the city chosen by the user
  useEffect(() => {
    swiper.current.scrollBy(next.diff, true);
  }, [next]);

  return (
    //  $FlowFixMe
    <Swiper
      activeDotColor={Colors.Mercury}
      activeDotStyle={Styles.ActiveDot}
      dotColor={Colors.Mercury}
      dotStyle={Styles.Dot}
      loop={false}
      onIndexChanged={Callback}
      ref={swiper}
      showsPagination={true}>
      {Slides(cities)}
    </Swiper>
  );
};
