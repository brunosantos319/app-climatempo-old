/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import React, {useState} from 'react';
import {TextInput} from 'react-native';
import Colors from '~/lib/Colors';

import Styles from './styles';
import type {InputProps} from './_types';

const InputWithLine = (props: InputProps): React$Node => {
  // Local variables
  const [focus, setFocus] = useState(false);

  // Dinamic style
  const Disabled = !props.editable ? Styles.Disabled : {};
  const Line = focus ? Styles.Active : Styles.Inactive;

  // OnFocus event
  function onFocus(): void {
    setFocus(true);
    if (props.onFocus) {
      props.onFocus();
    }
  }

  // OnBlur event
  function onBlur(): void {
    setFocus(false);
    if (props.onBlur) {
      props.onBlur();
    }
  }

  return (
    <TextInput
      selectionColor={Colors.Blue}
      editable={!!props.editable}
      keyboardType={props.keyboardType || 'default'}
      onChangeText={props.callback}
      placeholder={props.placeholder}
      secureTextEntry={!!props.password}
      style={[Styles.Input, Line, Disabled]}
      underlineColorAndroid={Colors.Transparent}
      value={props.value}
      onFocus={onFocus}
      onBlur={onBlur}
    />
  );
};

export default InputWithLine;
