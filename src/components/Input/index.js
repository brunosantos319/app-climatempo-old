/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import React, {useState} from 'react';
import {TextInput, View, TouchableOpacity, Dimensions} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Colors from '~/lib/Colors';
import {UserEvents} from '~/lib/Analytics';

import Styles from './styles';
import type {InputProps} from './_types';

const Input = (props: InputProps): React$Node => {
  const [show, setShow] = useState(false);
  const isPassword = props.type === 'password';
  const Color = {backgroundColor: props.color};
  const size = props.size ? props.size : 65;
  const Width = {
    width: Dimensions.get('window').width - size,
  };

  // Update text
  function Update(text): void {
    props.callback(text);
  }

  // Build icon
  function Icon(icon: string): React$Node {
    return (
      <TouchableOpacity style={Styles.Icon} onPress={() => setShow(!show)}>
        {/*
          $FlowFixMe: Literal types are meant to be treated as atomic units, not got at runtime.
          Flow does not understand type-level runtime strings of string-literal types.
         */}
        <Ionicons color={Colors.Gray} name={icon} size={30} />
      </TouchableOpacity>
    );
  }

  function OnBlur() {
    if (props.type === 'name') {
      UserEvents.NameProfile();
    }
  }

  return (
    <View style={Styles.Container}>
      <TextInput
        style={[Styles.Input, Color, Width]}
        onBlur={OnBlur}
        onChangeText={Update}
        value={props.value}
        placeholder={props.placeholder}
        autoCompleteType={props.type}
        autoCapitalize="none"
        secureTextEntry={isPassword && !show}
        textContentType="oneTimeCode"
      />
      {isPassword ? Icon(show ? 'md-eye' : 'md-eye-off') : null}
    </View>
  );
};

export default Input;
