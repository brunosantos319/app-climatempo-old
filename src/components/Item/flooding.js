/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */

import React from 'react';
import {Text} from 'react-native';

import {translate} from '~/lib/I18n';
import Styles from './styles';

const Flooding = (): React$Node => {
  const points = 237;

  return (
    <Text style={Styles.Colors}>{`${points} ${translate('points')}`}</Text>
  );
};

export default Flooding;
