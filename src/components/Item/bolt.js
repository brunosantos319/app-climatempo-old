/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */

import React from 'react';
import {Text} from 'react-native';

import {translate} from '~/lib/I18n';
import Styles from './styles';

type BoltProps = {
  bolts: number,
};

const Bolt = (props: BoltProps): React$Node => {
  return (
    <Text style={Styles.Colors}>{`${props.bolts} ${translate(
      'last-24-hours',
    )}`}</Text>
  );
};

export default Bolt;
