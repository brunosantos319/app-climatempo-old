/**
 * @author Bruno Oliveira <bruno.oliveira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import React, {useEffect} from 'react';
import {
  Animated,
  Dimensions,
  View,
  TouchableWithoutFeedback,
  StatusBar,
  Platform,
} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';

import {ActionCreators as ControlActions} from '~/lib/Store/Ducks/Control';
import ShortcutComponent from './shortcut';
import Constants from '~/config/Constants';

import type {ShortcutProps} from './_types';
import Styles from './styles';

// Animation
const {height} = Dimensions.get('window');
const {currentHeight} = StatusBar;
const top =
  height + (Platform.OS === 'android' ? currentHeight : Constants.BAR_HEIGHT);

let sizeState = (top + 10) * -1;

const Shortcut = (props: ShortcutProps): React$Node | null => {
  // Dispatch and location state
  const dispatch = useDispatch();
  const {shortcutsIsOpen} = useSelector(state => state.control);
  const {isOpen} = useSelector(state => state.menu);
  const size = new Animated.Value(sizeState);

  // Up gesture
  function Open(): void {
    const config = {
      duration: 300,
      toValue: 0,
      useNativeDriver: false,
    };
    Animated.timing(size, config).start(() => {
      sizeState = 0;
    });
  }

  // Down gesture
  function Close(): void {
    const config = {
      duration: 300,
      toValue: (top + 10) * -1,
      useNativeDriver: false,
    };

    Animated.timing(size, config).start(() => {
      sizeState = (top + 10) * -1;
      dispatch(ControlActions.open(false));
    });
  }

  useEffect(() => {
    shortcutsIsOpen && !isOpen ? Open() : Close();
  }, [shortcutsIsOpen, isOpen]);

  return (
    <Animated.View style={[Styles.Container, {top: size}]}>
      <View style={Styles.Content}>
        <ShortcutComponent componentId={props.componentId} />
      </View>
      <TouchableWithoutFeedback onPress={Close}>
        <View style={Styles.Close} />
      </TouchableWithoutFeedback>
    </Animated.View>
  );
};

export default Shortcut;
