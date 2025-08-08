/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import React, {useEffect} from 'react';
import {View, Text} from 'react-native';
import {useSelector, useDispatch} from 'react-redux';

import FakeMap from '~/components/FakeMap';
import Item from '~/components/Item';
import Updated from '~/components/Updated';
import Admob, {Adunits} from '~/components/Admob';

import Analytics from '~/lib/Analytics';
import {translate} from '~/lib/I18n';
import String from '~/lib/String';
import {ActionCreators as LightningActions} from '~/lib/Store/Ducks/Lightning';

import Styles from './styles';
import type {NowProps} from './_types';

const Now = (props: NowProps): React$Node => {
  const dispatch = useDispatch();
  const {city} = useSelector(state => state.slide);
  const weatherNow = useSelector(state => state.now);
  const lightning = useSelector(state => state.lightning);
  const today = useSelector(state => state.today);
  const user = useSelector(state => state.user);
  const {segments} = useSelector(state => state.ads);

  const data =
    weatherNow && city && weatherNow.cities && weatherNow.cities[city]
      ? weatherNow.cities[city]
      : {};

  const variables =
    today && today.cities && city && today.cities[city]
      ? today.cities[city]
      : {};

  const bolts =
    lightning && city && lightning.cities && lightning.cities[city]
      ? lightning.cities[city]
      : 0;

  const fireFocus =
    today &&
    city &&
    today.cities &&
    today.cities[city] &&
    Object.hasOwnProperty.call(today.cities[city], 'fireFocus')
      ? today.cities[city].fireFocus
      : 0;

  const name = `${String.Size(data.city, 20)}, ${data.uf}`;

  useEffect(() => {
    dispatch(LightningActions.get());
  }, []);

  useEffect(()=>{
     // Analytics
    Analytics.tracker({
    segments: segments[city],
    user: user,
    view: Analytics.Screens.NOW,
    });
  },[])

  return (
    <View style={Styles.Container}>
      <View style={Styles.Box}>
        <View>
          <Text style={Styles.Title}>{translate('weather-now')}</Text>
          <Updated />
        </View>

        <View style={Styles.City}>
          <Text style={Styles.CityName}>{name}</Text>
        </View>

        <Text style={Styles.Phrase}>{data.shortPhrase}</Text>

        <Text style={Styles.Variables}>{translate('variables')}</Text>

        <View style={Styles.VariablesContainer}>
          <Item
            text={translate('temperature')}
            max={data.temperatureNow}
            type="TEMPERATURE"
          />

          <Item
            text={translate('pressure')}
            pressure={data.pressure}
            type="PRESSURE"
          />

          <Item
            text={translate('wind')}
            direction={data.windDirection}
            velocity={data.windVelocity}
            type="WIND"
          />

          <Item
            text={translate('humidity')}
            max={data.humidity}
            type="HUMIDITY"
          />

          <Item
            text={translate('rainbow')}
            last
            type="RAINBOW"
            probability={variables.rainbow}
          />
        </View>

        <Text style={Styles.Registers}>{translate('registers')}</Text>

        <View style={Styles.VariablesContainer}>
          <Item text={translate('bolt')} bolts={bolts} type="BOLT" />
          <Item text={translate('fire')} focus={fireFocus} type="FIRE" />
        </View>

        <Text style={[Styles.Registers, Styles.MarginBottom]}>
          {translate('maps')}
        </Text>
        <FakeMap componentId={props.componentId} type={'now'} />

        <View style={Styles.Ad}>
          {Admob.Banner(Adunits.NOW_MIDDLE, undefined, segments[city])}
        </View>
      </View>
    </View>
  );
};

export default Now;
