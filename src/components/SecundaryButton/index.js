/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import React from 'react';
import {Text, TouchableOpacity, View} from 'react-native';
import type {ButtonSecundaryProps} from './_type';

import Styles from './styles';

export default (props: ButtonSecundaryProps): React$Node => {
  return (
    <View style={Styles.Container}>
      <TouchableOpacity onPress={props.callback} style={Styles.Button}>
        <Text style={Styles.Text}>{props.text}</Text>
      </TouchableOpacity>
    </View>
  );
};
