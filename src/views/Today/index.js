/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @author Bruno Oliveira <bruno.oliveira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import React, {useState, useEffect} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {View, Text, TouchableOpacity, Animated} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

import Item from '~/components/Item';
import Quarter from '~/components/Quarter';
import SunriseAndSunset from '~/components/SunriseAndSunset';
import Updated from '~/components/Updated';
import FakeMap from '~/components/FakeMap';
import Hourly from './hourly';

import Analytics, {TabsEvents} from '~/lib/Analytics';
import Colors from '~/lib/Colors';
import Date from '~/lib/Date';
import {translate} from '~/lib/I18n';
import String from '~/lib/String';
import {ActionCreators as TodayActions} from '~/lib/Store/Ducks/Today';

import Styles from './styles';
import type {TodayProps} from './_types';

const Today = (props: TodayProps): React$Node => {
  const dispatch = useDispatch();
  const {city} = useSelector(state => state.slide);
  const today = useSelector(state => state.today);
  const weatherNow = useSelector(state => state.now);
  const natives = useSelector(state => state.natives);
  const user = useSelector(state => state.user);
  const {segments} = useSelector(state => state.ads);

  // Local variables
  const [box, setBox] = useState(1);

  const native =
    natives && natives.cities && natives.cities[city]
      ? natives.cities[city]
      : {};

  const variables =
    today && today.cities && city && today.cities[city]
      ? today.cities[city]
      : {};

  const data =
    weatherNow && weatherNow.cities && city && weatherNow.cities[city]
      ? weatherNow.cities[city]
      : {};

  const name = `${String.Size(data.city, 20)}, ${data.uf}`;

  function HourToHour(): void {
    TabsEvents.TrackHourToHour();
    setBox(2);
  }

  function Back(): void {
    TabsEvents.TrackBackHourToHour();
    setBox(1);
  }

  function BoxOne(): React$Node {
    return (
      <Animated.View style={[Styles.FullWidth]}>
        <Text style={Styles.Variables}>{translate('variables')}</Text>

        <View style={Styles.VariablesContainer}>
          <Item
            text={translate('temperature')}
            mode={1}
            type="TEMPERATURE"
            min={variables.min}
            max={variables.max}
          />

          <Item
            text={translate('rain')}
            mode={1}
            type="RAIN"
            precipitation={variables.rain.precipitation}
            probability={variables.rain.probability}
          />

          <Item
            text={translate('wind')}
            mode={1}
            type="WIND"
            velocity={variables.wind.maxVelocity}
            direction={variables.wind.direction}
          />

          <Item
            text={translate('humidity')}
            mode={1}
            type="HUMIDITY"
            max={variables.humidity.max}
            min={variables.humidity.min}
          />

          <Item
            text={translate('rainbow')}
            last
            type="RAINBOW"
            probability={variables.rainbow}
          />
        </View>

        <TouchableOpacity
          style={[Styles.Row, Styles.SelfCenter]}
          onPress={HourToHour}>
          <Text style={Styles.HourToHour}>{translate('hour-to-hour')}</Text>
          <Icon
            style={Styles.Bottom}
            name="keyboard-arrow-right"
            size={25}
            color={Colors.Denim}
          />
        </TouchableOpacity>

        <Text style={Styles.Registers}>{translate('indexes')}</Text>

        <View style={Styles.VariablesContainer}>
          <Item text={translate('flu')} type="FLU" condition={native.coldFlu} />
          <Item
            text={translate('mosquito')}
            type="MOSQUITO"
            condition={native.mosquito}
          />
          <Item text={translate('skin')} type="SKIN" condition={native.skin} />
          <Item text={translate('uv')} last type="UV" condition={native.uv} />
        </View>

        <Text style={[Styles.Registers, Styles.MarginBottom]}>
          {translate('maps')}
        </Text>
        <FakeMap componentId={props.componentId} type={'today'} />
      </Animated.View>
    );
  }

  function BoxTwo(): React$Node {
    return (
      <Animated.View style={[Styles.FullWidth]}>
        <Hourly Back={Back} />
      </Animated.View>
    );
  }

  useEffect(() => {
    dispatch(TodayActions.get());
  }, []);

  useEffect(()=>{
    // Analytics
    Analytics.tracker({
    segments: segments[city],
    user: user,
    view: Analytics.Screens.TODAY,
    });
  },[])

  return (
    <View style={Styles.Container}>
      <View style={Styles.Box}>
        <View>
          <Text style={Styles.Title}>
            {`${translate('forecast-today')} (${Date.Current()})`}
          </Text>
          <Updated />
        </View>
        <View style={Styles.City}>
          <Text style={Styles.CityName}>{name}</Text>
        </View>

        <Text style={Styles.Phrase}>{variables.text}</Text>

        <SunriseAndSunset city={city} />
        <Quarter icons={variables.icons} />

        <View style={Styles.Row}>{box === 1 ? BoxOne() : BoxTwo()}</View>
      </View>
    </View>
  );
};

export default Today;
