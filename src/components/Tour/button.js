/**
 * @author Bruno Oliveira <bruno.oliveira@climatempo.com.br>
 * @copyright Climatempo
 */

import React from 'react';
import {View, Text} from 'react-native';

import styles from 'react-native-copilot/src/components/style';
import Styles from './styles';

type Props = {
  wrapperStyle: any,
  style: any,
  rest: any,
};

const Button = ({wrapperStyle, style, ...rest}: Props) => (
  <View style={[styles.button, wrapperStyle]}>
    <Text style={Styles.buttonText} {...rest} />
  </View>
);

export default Button;
