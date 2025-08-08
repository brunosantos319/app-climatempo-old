/* eslint-disable prettier/prettier */
/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */

import {Image} from 'react-native';

import type {ImageBase64Props} from './_types';
import React from 'react';

const ImageBase64 = (props: ImageBase64Props): React$Node => {
  if (!props.mime || !props.data) {
    return null;
  }

  const uri = `data:${props.mime || ''};base64,${props.data || ''}`;

  /*
    $FlowFixMe: Literal types are meant to be treated as atomic units, not got at runtime.
    Flow doesn't understand that react-native make a cache from image url as number and it do app more fast.
    */
  return <Image source={{uri}} style={props.style} resizeMode={props.resizeMode || 'contain'} />;
};

export default ImageBase64;
