/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import React, {useEffect, useMemo} from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import {useSelector, useDispatch} from 'react-redux';
import Entypo from 'react-native-vector-icons/Entypo';

import Accordion from '~/components/Accordion';
import Updated from '~/components/Updated';

import Analytics, {TabsEvents} from '~/lib/Analytics';
import String from '~/lib/String';
import {translate} from '~/lib/I18n';

import {ActionCreators as FifteenActions} from '~/lib/Store/Ducks/Fifteen';
import {ActionCreators as ListActions} from '~/lib/Store/Ducks/List';

import FirstAccordionContent from './firstAccordionContent';
import FirstAccordionHeader from './firstAccordionHeader';
import SecondAccordionContent from './secondAccordionContent';
import SecondAccordionHeader from './secondAccordionHeader';

import Styles from './styles';
import type {FifteenDaysProps} from './_types';

const FifteenDays = (props: FifteenDaysProps): React$Node => {
  const dispatch = useDispatch();
  const fifteen = useSelector(state => state.fifteen);
  const weatherNow = useSelector(state => state.now);
  const {city} = useSelector(state => state.slide);
  const {mode} = useSelector(state => state.list);
  const user = useSelector(state => state.user);
  const {segments} = useSelector(state => state.ads);


  const local = useMemo(() => {
    return city && weatherNow && weatherNow.cities && weatherNow.cities[city]
      ? weatherNow.cities[city]
      : {};
  }, [city]);

  const {days} = useMemo(() => {
    return fifteen && city && fifteen.cities && fifteen.cities[city]
      ? fifteen.cities[city]
      : {};
  }, [city]);

  const name = `${String.Size(local.city, 20)}, ${local.uf}`;

  function TypeVisualization(): React$Node {
    if (mode === 'list') {
      return (
        <Accordion
          header={FirstAccordionHeader}
          content={FirstAccordionContent}
          sections={days}
        />
      );
    } else {
      return (
        <Accordion
          header={SecondAccordionHeader}
          content={SecondAccordionContent}
          sections={days}
        />
      );
    }
  }

  function ChangeButton(): void {
    TabsEvents.ChangeListViewFifteenDays();
    dispatch(ListActions.set(mode === 'list' ? 'block' : 'list'));
  }

  // Call API at least once
  useEffect(() => {
    dispatch(FifteenActions.get());
  }, []);

  useEffect(()=>{
    // Analytics
    Analytics.tracker({
    segments: segments[city],
    user: user,
    view: Analytics.Screens.FIFTEEN_DAYS,
  });
  },[])

  return (
    <View style={Styles.Container}>
      <View style={Styles.Box}>
        <View style={Styles.Row}>
          <Text style={Styles.Title}>{translate('next-fifteen-days')}</Text>
          <Updated />
        </View>
        <View style={Styles.City}>
          <Text style={Styles.CityName}>{name}</Text>
          <TouchableOpacity style={Styles.List} onPress={ChangeButton}>
            <Entypo
              name={mode === 'list' ? 'list' : 'sweden'}
              size={25}
              style={Styles.Gray}
            />
          </TouchableOpacity>
        </View>
        {TypeVisualization()}
      </View>
    </View>
  );
};

export default FifteenDays;
