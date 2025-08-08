/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import React from 'react';
import {View, Text, Image} from 'react-native';

import Images from '~/lib/Images';
import Date from '~/lib/Date';
import moment from 'moment';

import Styles from './styles';

const Updated = (): React$Node => {
  const time = moment().format('HH:mm');

  return (
    <View style={Styles.Update}>
      {/*
        $FlowFixMe: Literal types are meant to be treated as atomic units, not got at runtime.
        Flow doesn't understand that react-native make a cache from image url as number and it do app more fast.
      */}
      <Image style={Styles.Image} source={Images.Updated} />
      <Text style={Styles.Text}>{`${Date.DayOfWeek()}, ${time.replace(
        ':',
        'h',
      )}`}</Text>
    </View>
  );
};

export default Updated;
