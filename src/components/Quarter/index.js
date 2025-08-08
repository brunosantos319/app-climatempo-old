/* eslint-disable prettier/prettier */
/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import React from 'react';
import {Text, View} from 'react-native';
import {translate} from '~/lib/I18n';
import ResolveIcon from '~/lib/ResolveIcon';

import type {QuartesProps} from './_type';
import Styles from './styles';

const Quater = (props: QuartesProps): React$Node => {

  const icons = props.icons;

  function Item(condition: string, text: string): React$Node {
    const Element = ResolveIcon(condition);

    return (
        <View style={Styles.Container}>
          <Element height={50}  width={50} />
          <Text style={Styles.Text}>{text}</Text>
        </View>
    );
  }

  return (
      <View style={Styles.Block}>
        {Item(icons.dawn || '', translate('dawn'))}
        {Item(icons.morning || '', translate('morning'))}
        {Item(icons.afternoon || '', translate('afternoon'))}
        {Item(icons.night || '', translate('night'))}
      </View>
  );
};

export default Quater;
