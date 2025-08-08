/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */

import React from 'react';
import {Text} from 'react-native';

import Styles from './styles';
type Props = {
  tweets: number,
};

const Twitter = (props: Props): React$Node => {
  return <Text style={Styles.Colors}>{`${props.tweets} Tweets`}</Text>;
};

export default Twitter;
