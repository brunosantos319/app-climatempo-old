/* eslint-disable prettier/prettier */
/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import React from 'react';
import {View, TouchableOpacity, Text} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import AntDesign from 'react-native-vector-icons/AntDesign';

import Colors from '~/lib/Colors';

import Styles from './styles';
import type {LinkItemProps} from './_types';

const LinkItem = (props: LinkItemProps): React$Node => {
  function Icon (name) {
    if (name === 'md-person') {
      return <Ionicons color={Colors.Gray} name={name} size={25} style={Styles.IconLeft}/>;
    }

    if (name === 'cog') {
      return <FontAwesome color={Colors.Gray} name={name} size={25} style={Styles.IconLeft}/>;
    }

    if (name === 'user-alt') {
      return <FontAwesome5 color={Colors.Gray} name={name} size={25} style={Styles.IconLeft}/>;
    }

    if (name === 'chat-processing') {
      return <MaterialCommunityIcons color={Colors.Gray} name={name} size={25} style={Styles.IconLeft}/>;
    }

    if (name === 'checkcircle') {
      return <AntDesign color={Colors.Gray} name={name} size={20} style={Styles.IconLeft}/>;
    }

    return <Ionicons color={Colors.Gray} name={'md-chatboxes'} size={25} style={Styles.IconLeft}/>;
  }

  return (
    <View style={Styles.Item}>
      <TouchableOpacity style={Styles.Touchable} onPress={props.callback}>
        <View style={Styles.Row}>
          {/*
          $FlowFixMe: Literal types are meant to be treated as atomic units, not got at runtime.
          Flow does not understand type-level runtime strings of string-literal types.
         */}
          {Icon(props.icon)}
          <Text style={Styles.Text}>{props.text}</Text>
          <MaterialIcons
            name="keyboard-arrow-right"
            size={25}
            style={Styles.IconRight}
          />
        </View>
      </TouchableOpacity>
    </View>
  );
};

export default LinkItem;
