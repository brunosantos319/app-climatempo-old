/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */

import React from 'react';
import {Text} from 'react-native';

import Styles from './styles';
type PressureProps = {
  pressure: number,
};

const Pressure = (props: PressureProps): React$Node => {
  return <Text style={Styles.Colors}>{`${props.pressure} hPa`}</Text>;
};

export default Pressure;
