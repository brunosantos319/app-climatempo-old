/**
 * @author Bruno Oliveira <bruno.oliveira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import React, {useState} from 'react';
import {Animated, View, Text, TouchableOpacity} from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import MaterialIcon from 'react-native-vector-icons/MaterialCommunityIcons';
import useTimeout from '~/lib/Timeout';

import {translate} from '~/lib/I18n';
import Styles from './styles';
import type {ModalProps} from './_types';

const Modal = (props: ModalProps): React$Node => {
  const [currentSize, setCurrentSize] = useState(() => -180);
  const [padding, setPadding] = useState(false);

  // Animation
  const top = new Animated.Value(currentSize * 1);

  // Local variables
  const condition = props.isEnable && props.isEditable;
  const zIndex = condition || padding ? 9 : 0;
  const Open = condition || padding ? Styles.ModalOpen : null;

  const timeoutPaddingTrue = useTimeout(() => {
    setCurrentSize(0);
    setPadding(true);
  }, 350);

  const timeoutPaddingFalse = useTimeout(() => {
    setCurrentSize(-180);
    setPadding(false);
  }, 350);

  if (condition) {
    const config = {duration: 300, toValue: 0, useNativeDriver: false};
    Animated.timing(top, config).start();
    currentSize !== 0 ? timeoutPaddingTrue.start() : null;
  } else {
    const config = {duration: 300, toValue: -180, useNativeDriver: false};
    Animated.timing(top, config).start();
    currentSize !== -180 ? timeoutPaddingFalse.start() : null;
  }

  return (
    <Animated.View style={[Styles.Animated, {top, zIndex}]}>
      <View style={[Styles.Modal, Open]}>
        <TouchableOpacity style={[Styles.Row, Styles.AlignCenter]}>
          <Icon name="trash" size={25} />
          <Text>{translate('delete')}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[Styles.Row, Styles.AlignCenter]}>
          <Icon name="trash-2" size={25} />
          <Text>{translate('delete-all')}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[Styles.Row, Styles.AlignCenter]}>
          <MaterialIcon name="email-open-outline" size={25} />
          <Text>{translate('mark-as-read')}</Text>
        </TouchableOpacity>
      </View>
      <View style={condition ? Styles.Shadow : Styles.FakeShadow} />
    </Animated.View>
  );
};

export default Modal;
