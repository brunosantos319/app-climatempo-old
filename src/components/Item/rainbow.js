/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */

import React from 'react';
import {Text} from 'react-native';

import Styles from './styles';
type RainbowProps = {
  probability: string | number,
};

const Rainbow = (props: RainbowProps): React$Node => {
  return <Text style={Styles.Colors}>{`${props.probability}`}</Text>;
};

export default Rainbow;
