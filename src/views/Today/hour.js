/**
 * @author Bruno Oliveira <bruno.oliveira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import React from 'react';
import {View, Text} from 'react-native';

import Colors from '~/lib/Colors';
import ResolveIcon from '~/lib/ResolveIcon';

import WindDirection from '~/components/WindDirection';

import Styles from './styles';
import type {HourProps} from './_types';

const Hour = (props: HourProps): React$Node => {
  const Element = ResolveIcon(props.icon || '1');
  return (
    <View style={[Styles.Hour, Styles.Flex6, Styles.Row]}>
      <View style={[Styles.Item, Styles.Flex]}>
        <View style={Styles.Circle}>
          <Text style={Styles.Text}>{props.hour || '--'}h</Text>
        </View>
      </View>

      <View style={[Styles.Item, Styles.Flex]}>
        {/* $FlowFixMe */}
        <Element style={Styles.Icon} width={35} height={35} />
      </View>

      <View style={[Styles.Row, Styles.Flex4]}>
        <View style={Styles.Flex}>
          <View style={Styles.Center}>
            <Text style={Styles.Text}>{props.temperature || '--'}º</Text>
          </View>
        </View>
        <View style={Styles.Flex}>
          <View style={Styles.Center}>
            <Text style={Styles.Text}>
              {parseFloat(props.precipitation).toFixed(1) || '--'}mm
            </Text>
          </View>
        </View>
        <View style={Styles.Flex}>
          <View style={Styles.Center}>
            <WindDirection
              direction={props.direction || '--'}
              color={Colors.Black}
            />
            <Text style={Styles.Text}>{props.direction || '--'}</Text>
          </View>
          <View style={Styles.Center}>
            <Text style={Styles.GrayText}>
              {parseInt(props.velocity, 10) || '--'} km/h
            </Text>
          </View>
        </View>
        <View style={Styles.Flex}>
          <View style={Styles.Center}>
            <Text style={Styles.Text}>{props.humidity || '--'}%</Text>
          </View>
        </View>
      </View>
    </View>
  );
};

export default Hour;
