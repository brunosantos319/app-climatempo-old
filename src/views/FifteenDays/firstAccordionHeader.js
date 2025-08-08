/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import React from 'react';
import {View, Text, Animated} from 'react-native';
import Arrow from 'react-native-vector-icons/Feather';
import Icon from 'react-native-vector-icons/MaterialIcons';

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

  // Render info
  function InfosHeader(): React$Node | null {
    if (!isActive) {
      return (
        <View style={Styles.InfosHeader}>
          <View style={Styles.InfosItem}>
            {/* $FlowFixMe */}
            <Element style={Styles.Icon} height={33} width={33} />
          </View>
          <View style={[Styles.Row, Styles.InfosItem]}>
            <Text style={Styles.InfoText}>
              <Arrow color={Colors.Blue} name="arrow-down" size={18} />
              {item.temperature.min}º
            </Text>
          </View>
          <View style={[Styles.Row, Styles.InfosItem]}>
            <Text style={Styles.InfoText}>
              <Arrow color={Colors.Red} name="arrow-up" size={18} />
              {item.temperature.max}º
            </Text>
          </View>
          <View style={Styles.InfosItem}>
            <Text
              style={
                item.rain.precipitation > 0 ? Styles.ColorBlue : Styles.InfoText
              }>
              {item.rain.precipitation}mm
            </Text>
          </View>
        </View>
      );
    }

    return null;
  }

  return (
    <View
      key={item.date}
      style={[
        Styles.Header,
        Styles.Row,
        isActive
          ? [Styles.MarginTop, Styles.Alabaster, Styles.BorderTop]
          : Styles.BorderBottom,
      ]}>
      <View style={[Styles.Flex1ahalf, Styles.Left10]}>
        <Text style={Styles.Day}>{item.dayOfWeek}</Text>
        <Text style={[Styles.FontSize12, Styles.Gray]}>{item.date}</Text>
      </View>
      <View style={Styles.Flex5}>{InfosHeader()}</View>
      <View style={[Styles.Flex1, Styles.JustifyCenter]}>
        <View style={Styles.Arrow}>
          <Animated.Text style={{transform: [{rotate}]}}>
            <Icon name="keyboard-arrow-right" size={20} />
          </Animated.Text>
        </View>
      </View>
    </View>
  );
};

export default Header;
