/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import React from 'react';
import {Text} from 'react-native';

import Styles from './styles';

export default (): void => {
  const render = Text.render;
  Text.defaultProps = Text.defaultProps || {};
  Text.defaultProps.allowFontScaling = false;

  Text.render = function (...args): React$Node {
    const origin = render.call(this, ...args);
    return React.cloneElement(origin, {
      style: [Styles.Text, origin.props.style],
    });
  };
};
