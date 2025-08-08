/**
 * @author Bruno Oliveira <bruno.oliveira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import React from 'react';
import {View, Text} from 'react-native';

import Styles from './styles';
import type {NotificationProps} from './_types';

const Notification = (props: NotificationProps): React$Node => {
  return (
    <React.Fragment>
      <View
        style={[
          Styles.Row,
          Styles.Box,
          props.visualized === false ? Styles.Mercury : null,
        ]}>
        <View style={Styles.JustifyCenter}>
          <View style={props.visualized === false ? Styles.Alert : null} />
        </View>
        <View style={Styles.JustifyCenter}>
          <Text style={props.visualized === false ? Styles.Bold : null}>
            {props.title}
          </Text>
          <Text style={[Styles.Date]}>{props.hour}</Text>
        </View>
      </View>
    </React.Fragment>
  );
};

export default Notification;
