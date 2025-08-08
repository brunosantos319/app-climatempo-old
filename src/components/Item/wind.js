/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */

import React from 'react';
import {Text, View} from 'react-native';

import WindDirection from '~/components/WindDirection';
import Styles from './styles';
type Props = {
  direction: string,
  velocity: number,
};

const Wind = (props: Props): React$Node => {
  return (
    <View style={Styles.Row}>
      <WindDirection direction={props.direction} />
      <Text style={Styles.Colors}>
        {`${props.direction} - ${props.velocity}km/h`}
      </Text>
    </View>
  );
};

export default Wind;
