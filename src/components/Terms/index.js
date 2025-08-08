/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import React from 'react';
import {View, TouchableOpacity, Text} from 'react-native';
import RadioButton from '../RadioButton';

import Styles from './styles';
import type {TermsProps} from './_types';

const Terms = (props: TermsProps): React$Node => {
  return (
    <View style={Styles.Container}>
      <TouchableOpacity onPress={props.callback}>
        <RadioButton
          style={Styles.Radio}
          text={props.text}
          selected={props.accepted}
        />
      </TouchableOpacity>
      <TouchableOpacity onPress={props.linkCallback}>
        <Text style={Styles.Link}>{props.link}</Text>
      </TouchableOpacity>
    </View>
  );
};

export default Terms;
