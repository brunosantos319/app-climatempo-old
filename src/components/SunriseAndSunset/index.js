/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import React, {useEffect} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {View, Text, Image} from 'react-native';
import moment from 'moment';

import Images from '~/lib/Images';
import {ActionCreators as SunActions} from '~/lib/Store/Ducks/Sun';

import type {SunriseAndSunsetProps} from './_types';
import Styles from './styles';

const SunriseAndSunset = (props: SunriseAndSunsetProps): React$Node => {
  const dispatch = useDispatch();
  const sun = useSelector(state => state.sun);

  const tmp =
    sun && sun.locales && sun.locales[props.city]
      ? sun.locales[props.city]
      : {};

  const sunset = moment(tmp.sunset).format('HH:mm');
  const sunrise = moment(tmp.sunrise).format('HH:mm');

  useEffect(() => {
    dispatch(SunActions.fetch());
  }, []);

  return (
    <View style={Styles.Sun}>
      <Text style={Styles.Text}>{sunrise.replace(':', 'h')}</Text>
      <Image style={Styles.Image} source={Images.Sun} />
      <Text style={Styles.Text}>{sunset.replace(':', 'h')}</Text>
    </View>
  );
};

export default SunriseAndSunset;
