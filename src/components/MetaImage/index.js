/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import React from 'react';
import {Dimensions, View} from 'react-native';

import Constants from '~/config/Constants';
import Vectors from '~/lib/Vectors';
import Meta from '~/assets/Json/Meta.json';
import Opacity from '~/assets/Json/MetaOpacity.json';

import Styles from './styles';
import type {MetaImageProps} from './_types';

const {width} = Dimensions.get('window');

const MetaImage = (props: MetaImageProps): React$Node => {
  // Mount uri and opacity
  function Content(): any {
    const meta = Meta[props.localeId];

    if (meta === 'seaside') {
      return {
        Element: Vectors.Beach[props.condition],
        opacity: Opacity.seaside[props.condition],
      };
    }

    if (meta === 'agricultural') {
      return {
        Element: Vectors.Agricultural[props.condition],
        opacity: Opacity.agricultural[props.condition],
      };
    }

    return {
      Element: Vectors.City[props.condition],
      opacity: Opacity.city[props.condition],
    };
  }

  const {Element, opacity} = Content();

  return (
    <View key={`meta-image-${props.localeId}`} style={Styles.Container}>
      <Element
        style={{opacity}}
        preserveAspectRatio="xMinYMin slice"
        height={`${Constants.SVG_HEIGHT}`}
        width={`${width}`}
      />
    </View>
  );
};

export default MetaImage;
