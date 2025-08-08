/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */

import React from 'react';
import {Text} from 'react-native';

import Styles from './styles';
type Props = {
  condition: any,
};

const Mosquito = (props: Props): React$Node => {
  return <Text style={Styles.Colors}>{props.condition}</Text>;
};

export default Mosquito;
