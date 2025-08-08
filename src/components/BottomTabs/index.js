/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import React, {useState} from 'react';
import {
  View,
  TouchableOpacity,
  Text,
  Animated,
  Dimensions,
  Image,
} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {walkthroughable, CopilotStep} from 'react-native-copilot';

import {ActionCreators as TabsActions} from '~/lib/Store/Ducks/Tabs';
import {translate} from '~/lib/I18n';
import Images from '~/lib/Images';
import Styles from './styles';
import type {BottomTabsProps} from './_types';

const CopilotTouchable = walkthroughable(TouchableOpacity);

const TranslateMap = {
  [0]: translate('tour-now'),
  [1]: translate('tour-today'),
  [2]: translate('tour-fifteen'),
  [3]: translate('tour-health'),
};

const BottomTabs = (props: BottomTabsProps): React$Node => {
  // Dispatch and location state
  const dispatch = useDispatch();
  const current = useSelector(state => state.tabs.current);

  // Local variables
  const [old, setOld] = useState(() => -1);

  // Animation
  const {width} = Dimensions.get('window');
  const factor = width / 4;
  const line = new Animated.Value(old * factor);

  // Change active tab
  function Change(index: number, callback: function | null): function {
    return () => {
      if (current !== old) {
        setOld(current);
      }

      if (current !== index) {
        dispatch(TabsActions.change(index));
        callback ? callback() : null;
      }
    };
  }

  // Render a single item of tab
  function Item(
    index: number,
    callback: function | null,
    text: string,
    image: number | string,
  ) {
    let Color = null;
    let TintColor = Styles.TintColorInactive;

    if (current === index) {
      Color = Styles.Color;
      TintColor = Styles.TintColor;
    }

    return (
      <CopilotStep
        text={TranslateMap[index]}
        order={index + 5}
        name={`item-${index}`}>
        <CopilotTouchable
          onPress={Change(index, callback)}
          style={Styles.Touchable}>
          {/* $FlowFixMe */}
          <Image style={[Styles.Icon, TintColor]} source={image} />
          <Text style={[Styles.Text, Color]}>{text}</Text>
        </CopilotTouchable>
      </CopilotStep>
    );
  }

  // Run animation
  const toValue = current * factor;
  const config = {duration: 200, toValue, useNativeDriver: false};
  Animated.timing(line, config).start();

  return (
    <View style={Styles.Container}>
      <View style={Styles.Border} />
      <Animated.View
        style={[Styles.Active, {transform: [{translateX: line}]}]}
      />
      {Item(0, null, translate('now'), Images.Brightness)}
      {Item(1, null, translate('today'), Images.Schedule)}
      {Item(2, null, translate('fifteen-days'), Images.Calendar)}
      {Item(3, null, translate('health'), Images.Health)}
    </View>
  );
};

export default BottomTabs;
