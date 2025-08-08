/* eslint-disable prettier/prettier */
/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import React from 'react';
import {Text, TouchableOpacity} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Colors from '~/lib/Colors';
import Styles from './styles';

import type {LoginButtonProps} from './_types';

const LoginButton = (props: LoginButtonProps): React$Node => {
  const Background = props.color ? {backgroundColor: props.color} : {};
  const Border = props.border ? {borderColor: props.border} : {};
  // const Width = props.width ?

  // Build icon
  function Icon(icon: string): React$Node {
    /* $FlowFixMe: Literal types are meant to be treated as atomic units, not got at runtime.
      Flow does not understand type-level runtime strings of string-literal types. */
    return <Ionicons color={Colors.White} name={icon} size={30} style={Styles.Icon}/>;
  }

  const Align = props.textAlign === 'center' ?  Styles.TextCenter : Styles.Text;

  return (
    <TouchableOpacity
      onPress={props.callback}
      style={[Styles.Button, Background, Border]}>
      {props.icon ? Icon(props.icon) : null}
      <Text style={Align}>{props.text}</Text>
    </TouchableOpacity>
  );
};

export default LoginButton;
