/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */

import React from 'react';
import {Text} from 'react-native';

import {translate} from '~/lib/I18n';
import Styles from './styles';
type FireProps = {
  focus: number,
};

const Fire = (props: FireProps): React$Node => {
  return (
    <Text style={Styles.Colors}>{`${props.focus} ${translate(
      'fire-focus',
    )}`}</Text>
  );
};

export default Fire;
