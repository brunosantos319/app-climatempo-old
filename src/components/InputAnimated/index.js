/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import React, {useState} from 'react';
import {TextInput, View, Animated} from 'react-native';
import {TextInputMask} from 'react-native-masked-text';

import Colors from '~/lib/Colors';
import {UserEvents} from '~/lib/Analytics';

import Styles from './styles';
import type {AnimatedInputProps} from './_types';

const InputAnimated = (props: AnimatedInputProps): React$Node => {
  // Local variables
  const [focus, setFocus] = useState(false);
  const hasContent = props.value && props.value.length;

  // Animation
  const inicial = hasContent ? -5 : 25;
  const top = new Animated.Value(inicial);
  const Animation = {top};

  if (focus || hasContent) {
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
  const Disabled = !props.editable ? Styles.Disabled : {};
  const Line = focus ? Styles.Active : Styles.Inactive;
  const Color = focus || hasContent ? Styles.LabelActive : null;

  // OnFocus event
  function OnFocus(): void {
    setFocus(true);
    if (props.onFocus) {
      props.onFocus();
    }
  }

  // OnBlur event
  function OnBlur(): void {
    UserEvents.UserTelephone();
    UserEvents.UserName();
    setFocus(false);
    if (props.onBlur) {
      props.onBlur();
    }
  }

  // Render mask
  function Input() {
    if (props.mask) {
      const config = {
        dddMask: '(99) ',
        maskType: 'BRL',
        withDDD: true,
      };

      return (
        <TextInputMask
          type={props.mask}
          options={config}
          selectionColor={Colors.Blue}
          editable={!!props.editable}
          keyboardType={props.keyboardType || 'default'}
          onChangeText={value => props.callback(value)}
          secureTextEntry={!!props.password}
          style={[Styles.Input, Line, Disabled]}
          underlineColorAndroid={Colors.Transparent}
          value={props.value}
          onFocus={OnFocus}
          onBlur={OnBlur}
        />
      );
    }

    return (
      <TextInput
        selectionColor={Colors.Blue}
        editable={!!props.editable}
        keyboardType={props.keyboardType || 'default'}
        onChangeText={value => props.callback(value)}
        secureTextEntry={!!props.password}
        style={[Styles.Input, Line, Disabled]}
        underlineColorAndroid={Colors.Transparent}
        value={props.value}
        onFocus={OnFocus}
        onBlur={OnBlur}
      />
    );
  }

  return (
    <View style={Styles.Padding}>
      <Animated.Text style={[Styles.Label, Animation, Color]}>
        {props.placeholder}
      </Animated.Text>
      {Input()}
    </View>
  );
};

export default InputAnimated;
