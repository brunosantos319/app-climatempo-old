/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */

import {Dimensions} from 'react-native';
import type {Node} from 'react';
import Constants from '~/config/Constants';

const {height} = Dimensions.get('window');

const AdAdpaterHOC = (
  component: Node,
  forSmallScreen: boolean = false,
): React$Node => {
  // Show only if screen is bigger than MIN_SCREEN_SIZE
  if (!forSmallScreen && height >= Constants.MIN_SCREEN_SIZE) {
    return component;
  }

  // Show only if screen is smaller than MIN_SCREEN_SIZE
  if (forSmallScreen && height <= Constants.MIN_SCREEN_SIZE) {
    return component;
  }

  return null;
};

export default AdAdpaterHOC;
