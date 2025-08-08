/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import React from 'react';
import {View, Text} from 'react-native';
import Entypo from 'react-native-vector-icons/Entypo';

import Styles from './styles';
import type {RadioButtonProps} from './_types';

const RadioButton = (props: RadioButtonProps): React$Node => {
  return (
    <View style={Styles.Container}>
      <View style={Styles.Box}>
        {/* eslint-disable-next-line prettier/prettier */}
        {props.selected ? <Entypo style={Styles.Check} name="check" size={13} /> : null}
      </View>
      <Text style={props.style}>{`  ${props.text}`}</Text>
    </View>
  );
};

export default RadioButton;
