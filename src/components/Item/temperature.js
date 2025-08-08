/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */

import React from 'react';
import {Text, View} from 'react-native';
import Icon from 'react-native-vector-icons/Feather';

import Colors from '~/lib/Colors';
import Styles from './styles';
type Props = {
  mode: number,
  max?: any,
  min?: any,
};

const Temperature = (props: Props): React$Node => {
  if (props.mode === 0) {
    return <Text style={Styles.Colors}>{`${props.max || '--'}º`}</Text>;
  }

  return (
    <View style={Styles.Row}>
      <View style={Styles.Item}>
        <Icon color={Colors.Denim} name="arrow-down" size={18} />
        <Text style={Styles.Colors}>{`${props.min || '--'}º`}</Text>
      </View>
      <View style={Styles.Item}>
        <Icon color={Colors.Red} name="arrow-up" size={18} />
        <Text style={Styles.Colors}>{`${props.max || '--'}º`}</Text>
      </View>
    </View>
  );
};

export default Temperature;
