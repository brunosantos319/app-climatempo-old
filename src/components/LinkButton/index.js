/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import React from 'react';
import {Text, TouchableOpacity} from 'react-native';
import Styles from './styles';

import type {LinkButtonProps} from './_types';

const LinkButton = (props: LinkButtonProps): React$Node => {
  return (
    <TouchableOpacity onPress={props.callback} style={Styles.Button}>
      <Text style={Styles.Text}>{props.text}</Text>
    </TouchableOpacity>
  );
};

export default LinkButton;
