/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import React from 'react';
import {View, Animated} from 'react-native';
import Picker from 'react-native-picker-select';
import {UserEvents} from '~/lib/Analytics';

import Styles from './styles';
import type {PickerProps} from './_types';

const CustomPicker = (props: PickerProps): React$Node => {
  // Local variables
  const hasContent = props.value && String(props.value).length;
  const placeholder = {key: 'key', label: ''};

  // Animation
  const inicial = hasContent ? -5 : 25;
  const top = new Animated.Value(inicial);
  const Animation = {top};

  if (hasContent) {
    // $FlowFixMe: Igonore animation pass props warning
    Animated.timing(top, {
      duration: 300,
      toValue: -5,
      useNativeDriver: false,
    }).start();
  } else {
    // $FlowFixMe: Igonore animation pass props warning
    Animated.timing(top, {
      duration: 300,
      toValue: inicial,
      useNativeDriver: false,
    }).start();
  }

  // Dinamic style
  const Color = hasContent ? Styles.LabelActive : null;
  const CustomStyles = {
    inputAndroid: [Styles.Input, Styles.Text],
    inputAndroidContainer: Styles.Picker,
    inputIOS: [Styles.Input, Styles.Text],
    inputIOSContainer: Styles.Picker,
  };

  function ValueChange(value): void {
    UserEvents.DataAboutUser(props.type);
    props.callback(value);
  }

  return (
    <View style={Styles.Padding}>
      <Animated.Text style={[Styles.Label, Animation, Color]}>
        {props.placeholder}
      </Animated.Text>
      <Picker
        disabled={props.disabled}
        value={props.value}
        itemKey={new Date().getTime()}
        onValueChange={ValueChange}
        placeholder={placeholder}
        style={CustomStyles}
        useNativeAndroidPickerStyle={false}
        items={props.items}
      />
    </View>
  );
};

export default CustomPicker;
