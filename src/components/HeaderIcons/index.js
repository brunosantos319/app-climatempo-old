/**
 * @author Bruno <bruno.oliveira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import React from 'react';
import {View} from 'react-native';

import Styles from './styles';
import type {HeaderIconsProps} from './_types';

const HeaderIcons = (props: HeaderIconsProps): React$Node => {
  // $FlowFixMe
  const [marginOne, marginTwo, marginThird, marginFourty] = props.margin;
  const First = props.icon[0];
  const Second = props.icon[1];
  const Third = props.icon[2];
  const Fourty = props.icon[3];

  return (
    <View style={Styles.Container}>
      <View style={Styles.Row}>
        <View style={[Styles.Item, Styles.Flex]}>
          {/* $FlowFixMe */}
          <First
            style={[Styles.Image, {marginLeft: marginOne}]}
            height={33}
            width={33}
          />
        </View>

        <View style={[Styles.Item, Styles.Flex]}>
          {/* $FlowFixMe */}
          <Second
            style={[Styles.Image, {marginLeft: marginTwo}]}
            height={33}
            width={33}
          />
        </View>

        <View style={[Styles.Item, Styles.Flex]}>
          {/* $FlowFixMe */}
          <Third
            style={[Styles.Image, {marginLeft: marginThird}]}
            height={33}
            width={33}
          />
        </View>

        <View style={[Styles.Item, Styles.Flex]}>
          {/* $FlowFixMe */}
          <Fourty
            style={[Styles.Image, {marginLeft: marginFourty}]}
            height={33}
            width={33}
          />
        </View>
      </View>
    </View>
  );
};

export default HeaderIcons;
