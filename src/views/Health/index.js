/**
 * @author Bruno <bruno.oliveira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import React, {useEffect} from 'react';
import {View, Text} from 'react-native';
import {useSelector} from 'react-redux';

import Analytics from '~/lib/Analytics';
import {translate} from '~/lib/I18n';
import String from '~/lib/String';
import Date from '~/lib/Date';

import Updated from '~/components/Updated';
import Item from '~/components/Item';
import NextFiveDays from './nextFiveDays';

import Styles from './styles';
import type {HealthProps} from './_types';

const Health = (props: HealthProps): React$Node => {
  const natives = useSelector(state => state.natives);
  const {city} = useSelector(state => state.slide);
  const weatherNow = useSelector(state => state.now);
  const user = useSelector(state => state.user);
  const {segments} = useSelector(state => state.ads);

  

  const native =
    natives && natives.cities && natives.cities[city]
      ? natives.cities[city]
      : {};

  const data =
    weatherNow && weatherNow.cities && city && weatherNow.cities[city]
      ? weatherNow.cities[city]
      : {};

  // Name of city
  const name = `${String.Size(data.city, 20)}, ${data.uf}`;

  // Today date
  const date = `${translate('today')} (${Date.Current()})`;

  useEffect(()=>{
    // Analytics
    Analytics.tracker({
    segments: segments[city],
    user: user,
    view: Analytics.Screens.HEALTH,
    });
  },[])

  return (
    <View style={Styles.Container}>
      <View style={Styles.Box}>
        <View>
          <Text style={[Styles.Gray, Styles.MarginBottom]}>
            {translate('forecast-index')}
          </Text>
          <Updated />
        </View>
        <View>
          <Text style={Styles.FontSize25}>{name}</Text>
        </View>

        <Text
          style={[Styles.FontSize16, Styles.MarginTop, Styles.MarginBottom]}>
          {translate('phrase-health')}
        </Text>

        <Text style={Styles.CurrentDate}>{date}</Text>
        <Text style={Styles.Registers}>{translate('indexes')}</Text>

        <View style={Styles.VariablesContainer}>
          <Item
            text={translate('mosquito')}
            type="MOSQUITO"
            condition={native.mosquito}
          />
          <Item text={translate('flu')} type="FLU" condition={native.coldFlu} />
          <Item text={translate('uv')} type="UV" condition={native.uv} />
          <Item
            text={translate('skin')}
            last
            type="SKIN"
            condition={native.skin}
          />
        </View>

        <NextFiveDays />
      </View>
    </View>
  );
};

export default Health;
