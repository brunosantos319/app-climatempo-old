/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import React from 'react';

import {View, Text, Animated, Image} from 'react-native';
import Arrow from 'react-native-vector-icons/Feather';
import Icon from 'react-native-vector-icons/MaterialIcons';
import moment from 'moment';

import Drops from '~/components/Drops';

import Images from '~/lib/Images';
import Colors from '~/lib/Colors';
import ResolveIcon from '~/lib/ResolveIcon';

import Styles from './styles';
import type {AccordionHeader} from './_types';

let lastItemAnimated = null;

const Header = (props: AccordionHeader): React$Node => {
  const {item, isActive, index} = props;
  const Element = ResolveIcon(item.icon);
  let animation = new Animated.Value(0);

  if (isActive && lastItemAnimated !== index) {
    lastItemAnimated = index;
    Animated.timing(animation, {
      duration: 300,
      toValue: 1,
      useNativeDriver: false,
    }).start();
  } else if (lastItemAnimated !== null && lastItemAnimated === index) {
    animation = new Animated.Value(1);
    lastItemAnimated = null;
    Animated.timing(animation, {
      duration: 300,
      toValue: 0,
      useNativeDriver: false,
    }).start();
  } else {
    Animated.timing(animation, {
      duration: 300,
      toValue: 0,
      useNativeDriver: false,
    }).start();
  }

  const rotate = animation.interpolate({
    inputRange: [0, 1],
    outputRange: ['90deg', '-90deg'],
  });

  const sunset = moment(item.sun.sunset).format('HH:mm');
  const sunrise = moment(item.sun.sunshine).format('HH:mm');

  function InfosHeader(): React$Node | null {
    if (!isActive) {
      return (
        <View style={[Styles.Padding, Styles.Border]}>
          <View>
            <Text style={Styles.Forecast}>{item.text}</Text>
          </View>
          <View style={[Styles.InfosHeader, Styles.Flex2]}>
            <View style={[Styles.Row, Styles.Flex1, Styles.JustifyCenter]}>
              <Text style={Styles.Text}>
                <Arrow color={Colors.Blue} name="arrow-down" size={18} />
                {item.temperature.min}º
              </Text>
              <Text style={[Styles.Text, Styles.MarginLeft]}>
                <Arrow color={Colors.Red} name="arrow-up" size={18} />
                {item.temperature.max}º
              </Text>
            </View>
            <View style={[Styles.Row, Styles.Flex1, Styles.JustifyCenter]}>
              <Drops precipitation={item.rain.probability} />
              <Text style={Styles.Text}>{item.rain.precipitation}mm</Text>
              <Text style={Styles.Text}> - </Text>
              <Text style={Styles.Text}>{item.rain.probability}%</Text>
            </View>
          </View>
        </View>
      );
    }

    return null;
  }

  return (
    <View style={!isActive ? Styles.MarginTop : null}>
      <View
        key={item.date}
        style={[
          Styles.Header,
          Styles.Row,
          Styles.Alabaster,
          Styles.BorderTop,
          props.isActive ? Styles.MarginTop : null,
        ]}>
        <View
          style={[Styles.Flex1, Styles.Left10, Styles.Row, Styles.AlignItems]}>
          <Element height={33} width={33} />
          <Text style={[Styles.Day, Styles.MarginLeft]}>
            {item.dayOfWeek.toUpperCase()}
          </Text>
          <Text style={Styles.DayByMonth}>{item.date}</Text>
        </View>
        <View style={Styles.Sun}>
          <Text style={Styles.SunText}>{sunrise.replace(':', 'h')}</Text>
          <Image style={Styles.Image} source={Images.Sun} />
          <Text style={Styles.SunText}>{sunset.replace(':', 'h')}</Text>
        </View>
        <View style={[Styles.Flex1, Styles.JustifyCenter]}>
          <View style={Styles.Arrow}>
            <Animated.Text style={{transform: [{rotate}]}}>
              <Icon name="keyboard-arrow-right" size={20} />
            </Animated.Text>
          </View>
        </View>
      </View>
      {InfosHeader()}
    </View>
  );
};

export default Header;
