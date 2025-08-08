/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import React from 'react';
import {View, Text} from 'react-native';
import StringUtils from '~/lib/String';
import Vectors from '~/lib/Vectors';

import Bolt from './bolt';
import Fire from './fire';
import Pressure from './pressure';
import Flooding from './flooding';
import Humidity from './humidity';
import Rain from './rain';
import Temperature from './temperature';
import Twitter from './twitter';
import Wind from './wind';
import Flu from './flu';
import Mosquito from './mosquito';
import Skin from './skin';
import UV from './uv';
import Rainbow from './rainbow';

import Styles from './styles';
import type {ItemProps} from './_types';

const Item = (props: ItemProps): React$Node => {
  const Last = props.last ? Styles.Last : null;
  const Element = Vectors[StringUtils.Capitalize(props.type)];

  // Render info about item
  function Left(): React$Node | null {
    switch (props.type) {
      case 'BOLT': {
        return <Bolt bolts={props.bolts || 0} />;
      }

      case 'FIRE': {
        return <Fire focus={props.focus || 0} />;
      }

      case 'FLOODING': {
        return <Flooding />;
      }

      case 'HUMIDITY': {
        return (
          <Humidity
            mode={props.mode || 0}
            min={props.min || '--'}
            max={props.max || '--'}
          />
        );
      }

      case 'RAIN': {
        return (
          <Rain
            mode={props.mode || 0}
            precipitation={props.precipitation || 0}
            probability={props.probability || 0}
          />
        );
      }

      case 'RAINBOW': {
        return <Rainbow probability={props.probability || 0} />;
      }

      case 'PRESSURE': {
        return <Pressure pressure={props.pressure || 0} />;
      }

      case 'TEMPERATURE': {
        return (
          <Temperature mode={props.mode || 0} min={props.min} max={props.max} />
        );
      }

      case 'TWITTER': {
        return <Twitter tweets={51} />;
      }

      case 'WIND': {
        return (
          <Wind
            direction={props.direction || '--'}
            velocity={props.velocity || 0}
          />
        );
      }

      case 'FLU': {
        return <Flu condition={props.condition || '--'} />;
      }

      case 'MOSQUITO': {
        return <Mosquito condition={props.condition || '--'} />;
      }

      case 'SKIN': {
        return <Skin condition={props.condition || '--'} />;
      }

      case 'UV': {
        return <UV condition={props.condition || '--'} />;
      }

      default: {
        return null;
      }
    }
  }

  return (
    <View style={[Styles.Container, Last]}>
      <View style={Styles.Box}>
        {/* $FlowFixMe */}
        <Element height={33} width={33} style={Styles.Icon} />
        <Text style={Styles.Text}>{props.text}</Text>
      </View>
      <View style={Styles.Value}>{Left()}</View>
    </View>
  );
};

export default Item;
