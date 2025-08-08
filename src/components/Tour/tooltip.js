/**
 * @author Bruno Oliveira <bruno.oliveira@climatempo.com.br>
 * @copyright Climatempo
 */

import React from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import styles from 'react-native-copilot/src/components/style';
import Styles from './styles';
import type {Step} from 'react-native-copilot/src/types.js';

import Button from './button.js';

type Props = {
  isFirstStep: boolean,
  isLastStep: boolean,
  handleNext: any,
  handlePrev: any,
  handleStop: any,
  currentStep: Step,
  labels: Object,
};

const Tooltip = ({
  isFirstStep,
  isLastStep,
  handleNext,
  handlePrev,
  handleStop,
  currentStep,
  labels,
}: Props) => (
  <View>
    <View style={styles.tooltipContainer}>
      <Text testID="stepDescription" style={Styles.text}>
        {currentStep.text}
      </Text>
    </View>
    <View style={[styles.bottomBar]}>
      {!isLastStep ? (
        <TouchableOpacity onPress={handleStop}>
          <Button>{labels.skip || 'Skip'}</Button>
        </TouchableOpacity>
      ) : null}
      {!isFirstStep ? (
        <TouchableOpacity onPress={handlePrev}>
          <Button>{labels.previous || 'Previous'}</Button>
        </TouchableOpacity>
      ) : null}
      {!isLastStep ? (
        <TouchableOpacity onPress={handleNext}>
          <Button>{labels.next || 'Next'}</Button>
        </TouchableOpacity>
      ) : (
        <TouchableOpacity onPress={handleStop}>
          <Button>{labels.finish || 'Finish'}</Button>
        </TouchableOpacity>
      )}
    </View>
  </View>
);

export default Tooltip;
