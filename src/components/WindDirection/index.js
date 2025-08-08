/* eslint-disable prettier/prettier */
/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import React from 'react';
import {Text, View} from 'react-native';
import Colors from '~/lib/Colors';
import Icon from 'react-native-vector-icons/Feather';

import type {WindDirectionProps} from './_types';
import Styles from './styles';

const WindDirection = (props: WindDirectionProps): React$Node => {
    // The wind blows from / to
    const directions = {
        E: 270,
        ENE: 247.5,
        ESE: 292.5,
        N: 180,
        NE: 225,
        NNE: 202.5,
        NNW: 157.5,
        NW: 135,
        S: 0,
        SE: 315,
        SSE: 337.5,
        SSW: 22.5,
        SW: 45,
        W: 90,
        WNW: 112.5,
        WSW: 67.5,
    };

    const degrees = props.direction ? directions[props.direction] : 0;
    const rotate = [{ transform: [{ rotate: `${degrees}deg` }] }];
    const ArrowColor = props.color ? props.color : Colors.Denim;

    return <View style={Styles.Container}>
      <Text style={rotate}>
        <Icon color={ArrowColor} name="arrow-up" size={18}/>
      </Text>
    </View>;
};

export default WindDirection;
