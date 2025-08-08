/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import React, {useState, useEffect} from 'react';
import {
  SafeAreaView,
  StatusBar,
  View,
  ScrollView,
  Dimensions,
  Platform,
  KeyboardAvoidingView,
} from 'react-native';

import {Navigation} from 'react-native-navigation';
import Colors from '~/lib/Colors';
import Styles from './styles';
import type {ContainerProps} from './_types';

const Container = (props: ContainerProps): React$Node => {
  // Constants
  const {height} = Dimensions.get('window');
  const isAndroid = Platform.OS === 'android';

  // Local variables
  const [screenHeight, setScreenHeight] = useState(height);
  const [scroll, setScroll] = useState(false);
  const [top, setTop] = useState(0);

  // Dinamic styles
  const Color = props.color ? {backgroundColor: props.color} : null;
  const Top = props.bar && top ? {paddingTop: top} : null;
  const Padding =
    typeof props.padding === 'number'
      ? {padding: props.padding}
      : Styles.Padding;

  // Called when content of view is changed
  function OnSizeChange(contentWidth, contentHeight) {
    setScreenHeight(contentHeight);
  }

  // Watch screenHeight variable
  useEffect(() => {
    setScroll(screenHeight > height);
  }, [screenHeight]);

  // Get top bar height
  useEffect(() => {
    Navigation.constants().then(constants => {
      const {topBarHeight} = constants;
      setTop(topBarHeight);
    });
  }, []);

  return (
    <SafeAreaView style={[Styles.Container, Color]}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.Blue} />
      <ScrollView
        style={Styles.Flex}
        contentContainerStyle={[Styles.Scrollview, Color]}
        scrollEnabled={scroll}
        onContentSizeChange={OnSizeChange}>
        <KeyboardAvoidingView
          style={Styles.Flex}
          behavior="padding"
          enabled={!isAndroid}>
          <View style={[Styles.Content, Padding, Top]}>{props.children}</View>
        </KeyboardAvoidingView>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Container;
