/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */

import React from 'react';
import {Text, View} from 'react-native';

import Drops from '~/components/Drops';
import Styles from './styles';
type Props = {
  mode: number,
  precipitation: number,
  probability: number,
};

const Rain = (props: Props): React$Node => {
  if (props.mode === 0) {
    return (
      <View style={Styles.Row}>
        <Drops precipitation={props.precipitation} />
        <Text style={Styles.Colors}>{`${props.precipitation}mm`}</Text>
      </View>
    );
  }

  return (
    <View style={Styles.Row}>
      <Drops precipitation={props.precipitation} />
      <Text style={Styles.Colors}>
        {`${props.precipitation}mm - ${props.probability}%`}
      </Text>
    </View>
  );
};

export default Rain;
