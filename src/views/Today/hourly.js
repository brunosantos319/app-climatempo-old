/**
 * @author Bruno Oliveira <bruno.oliveira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import React from 'react';
import {useSelector} from 'react-redux';
import {View, Text, TouchableOpacity} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import Hour from './hour';

import {translate} from '~/lib/I18n';
import Colors from '~/lib/Colors';
import Vectors from '~/lib/Vectors';
import HeaderIcons from '~/components/HeaderIcons';

import Styles from './styles';
import type {HourlyProps} from './_types';

const Hourly = (props: HourlyProps): React$Node => {
  const hourly = useSelector(state => state.hourly);
  const {city} = useSelector(state => state.slide);

  const humidity = hourly.humidity[city].data || [];
  const temperature = hourly.temperature[city].data || [];
  const rain = hourly.rain[city].data || [];
  const wind = hourly.wind[city].data || [];

  const data = [];

  temperature.forEach((item, index) => {
    if (item.hour % 2 === 0) {
      data.push({
        hour: item.hour < 9 ? `0${item.hour}` : item.hour,
        humidity: humidity[index].humidity,
        icon: item.icon,
        precipitation: rain[index].precipitation,
        temperature: item.temperature,
        windDirection: wind[index].direction,
        windVelocity: wind[index].velocity,
      });
    }
  });

  return (
    <React.Fragment>
      <View style={Styles.Bar}>
        <TouchableOpacity
          style={[Styles.Row, Styles.Button]}
          onPress={props.Back}>
          <Icon name="keyboard-arrow-left" size={25} color={Colors.Denim} />
          <Text style={Styles.Back}>{translate('back')}</Text>
        </TouchableOpacity>

        <View style={Styles.Icons}>
          {/* $FlowFixMe */}
          <HeaderIcons
            icon={[
              Vectors.Temperature,
              Vectors.Rain,
              Vectors.Wind,
              Vectors.Humidity,
            ]}
            margin={[0, 0, 0, 0]}
          />
        </View>
      </View>
      <View>
        {data.map(item => (
          <Hour
            key={item.hour}
            direction={item.windDirection}
            hour={item.hour}
            humidity={item.humidity}
            icon={item.icon}
            velocity={item.windVelocity}
            precipitation={item.precipitation}
            temperature={item.temperature}
          />
        ))}
      </View>
    </React.Fragment>
  );
};

export default Hourly;
