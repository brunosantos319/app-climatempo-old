/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import React from 'react';
import {View, Text, Platform} from 'react-native';
import Slider from '@react-native-community/slider';
import Colors from '~/lib/Colors';
import {translate} from '~/lib/I18n';
import {UserEvents} from '~/lib/Analytics';

import Styles from './styles';
import type {MeteorologicalSliderProps} from './_types';

const MeteorologicalSlider = (props: MeteorologicalSliderProps): React$Node => {
  // Get semantic status based on int value
  function GetStatus(): string {
    let status = translate('really-like');

    if (props.value < 33) {
      status = translate('dont-like');
    } else if (props.value < 66) {
      status = translate('like');
    }

    return status;
  }

  function Sliding(value): void {
    UserEvents.MeteorologicalTypes(props.type);
    props.callback(value);
  }

  return (
    <View style={Styles.Container}>
      <View style={Styles.Box}>
        <Text style={Styles.Message}>{props.text}</Text>
        <Slider
          maximumValue={100}
          minimumTrackTintColor={Colors.Denim}
          minimumValue={1}
          onSlidingComplete={Sliding}
          step={1}
          style={Styles.Flex4}
          thumbTintColor={Platform.select({
            android: Colors.Denim,
            ios: Colors.White,
          })}
          value={props.value}
        />
        <View style={Styles.Flex2}>
          <Text style={Styles.Status}>{GetStatus()}</Text>
        </View>
      </View>
    </View>
  );
};

export default MeteorologicalSlider;
