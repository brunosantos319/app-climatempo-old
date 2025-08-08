/**
 * @author Bruno Oliveira <bruno.oliveira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import React from 'react';
import {View, Text, Switch} from 'react-native';

import {translate} from '~/lib/I18n';
import Colors from '~/lib/Colors';

import Styles from './styles';
import type {BoxProps} from './_types';

const Box = (props: BoxProps): React$Node => {
  return (
    <View style={[Styles.Row, Styles.Switch]}>
      <Text>{translate('rain-alert')}</Text>
      <Switch
        thumbColor={Colors.White}
        trackColor={{
          false: Colors.Gray,
          true: Colors.Blue,
        }}
        style={Styles.Margin}
        onValueChange={() => undefined}
        value={props.enabled}
      />
    </View>
  );
};

export default Box;
