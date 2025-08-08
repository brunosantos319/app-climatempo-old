/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import React, {useState} from 'react';
import {Text, TouchableOpacity, Dimensions} from 'react-native';
import Tooltip from 'react-native-walkthrough-tooltip';

import {translate} from '~/lib/I18n';
import type {ToolTipProps} from './_types';

const TooltipWrapper = (props: ToolTipProps): React$Node => {
  const [open, setOpen] = useState(false);
  const [position, setPosition] = useState('top');

  function Show(e) {
    const {width, height} = Dimensions.get('window');
    const {pageX, pageY} = e.nativeEvent;
    const tooltipSize = 200;

    // Top
    if (tooltipSize <= pageY && tooltipSize > pageX) {
      setPosition('top');
    }
    // Left
    else if (tooltipSize <= pageX) {
      setPosition('left');
    }
    // Right
    else if (tooltipSize <= width - pageX) {
      setPosition('right');
    }
    // Bottom
    else if (tooltipSize <= height - pageY) {
      setPosition('bottom');
    }

    setOpen(true);
  }

  return (
    <Tooltip
      isVisible={open}
      content={<Text>{translate('relative-humidity')}</Text>}
      placement={position}
      disableShadow={true}
      onClose={() => setOpen(false)}>
      <TouchableOpacity onPress={Show}>{props.children}</TouchableOpacity>
    </Tooltip>
  );
};

export default TooltipWrapper;
