/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import React from 'react';
import {Text, View} from 'react-native';
import Styles from './styles';

const Separator = (): React$Node => {
  return (
    <View style={Styles.Container}>
      <View style={Styles.Line} />
      <Text style={Styles.Text}>Ou</Text>
      <View style={Styles.Line} />
    </View>
  );
};

export default Separator;
