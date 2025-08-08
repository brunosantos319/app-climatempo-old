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

import Content from './content';
import Constants from '~/config/Constants';

import {ActionCreators as AccordionActions} from '~/lib/Store/Ducks/Accordion';
import type {CustomBarFavoritesProps} from './_types';
import Styles from './styles';

// Animation
const {height} = Dimensions.get('window');
const {currentHeight} = StatusBar;
const top =
  height + (Platform.OS === 'android' ? currentHeight : Constants.BAR_HEIGHT);

let sizeState = (top + 10) * -1;

const CustomBarFavorites = (
  props: CustomBarFavoritesProps,
): React$Node | null => {
  // Dispatch and location state
  const dispatch = useDispatch();
  const {accordionIsOpen} = useSelector(state => state.accordion);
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
  function Close(e): void {
    const config = {
      duration: 300,
      toValue: (top + 10) * -1,
      useNativeDriver: false,
    };

    Animated.timing(size, config).start(() => {
      sizeState = (top + 10) * -1;
    });

    dispatch(AccordionActions.open(false));
  }

  useEffect(() => {
    accordionIsOpen && !isOpen ? Open() : Close();
  }, [accordionIsOpen, isOpen]);

  return (
    <Animated.View style={[Styles.Container, {top: size}]}>
      <View style={Styles.Content}>
        <Content componentId={props.componentId} />
      </View>
      <TouchableWithoutFeedback onPress={Close}>
        <View style={Styles.Close} />
      </TouchableWithoutFeedback>
    </Animated.View>
  );
};

export default CustomBarFavorites;
