/* eslint-disable prettier/prettier */
/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import React from 'react';
import {View} from 'react-native';
import Colors from '~/lib/Colors';
import CustomFonts from '~/lib/CustomFonts';

import type {DropsProps} from './_types';
import Styles from './styles';

const Drops = (props: DropsProps): React$Node => {
  return <View style={Styles.Container}>
      <CustomFonts color={props.precipitation > 0.1 ? Colors.Denim : Colors.Mercury} name="drop" size={14} />
      <CustomFonts color={props.precipitation > 2.5 ? Colors.Denim : Colors.Mercury} name="drop" size={14} />
      <CustomFonts color={props.precipitation > 7.5 ? Colors.Denim : Colors.Mercury} name="drop" size={14} />
  </View>;
};

export default Drops;
