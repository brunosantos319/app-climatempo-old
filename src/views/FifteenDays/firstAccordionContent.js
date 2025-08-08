/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import React, {useMemo} from 'react';
import {View, Text, Dimensions} from 'react-native';
import {useSelector} from 'react-redux';

import Admob, {Adunits} from '~/components/Admob';
import Constants from '~/config/Constants';
import Item from '~/components/Item';
import Quarter from '~/components/Quarter';
import {translate} from '~/lib/I18n';

import Styles from './styles';
import type {AccordionContent} from './_types';

const {width} = Dimensions.get('window');

// Ads config
const positions = [0, 5, 10];
const adunits = {
  [0]: Adunits.FIFTEEN_MIDDLE_1,
  [10]: Adunits.FIFTEEN_MIDDLE_3,
  [5]: Adunits.FIFTEEN_MIDDLE_2,
};

const Content = (props: AccordionContent): React$Node => {
  const {city} = useSelector(state => state.slide);
  const {segments} = useSelector(state => state.ads);
  const {item, index} = props;
  const supported =
    positions.includes(index) && width >= Constants.MIN_SCREEN_WIDTH;

  // Get info about ad segments
  const params = useMemo(() => {
    return city && segments && Object.keys(segments).length && segments[city]
      ? segments[city]
      : null;
  }, [city]);

  // Render ad on body of content
  function RenderAd(): React$Node | null {
    if (supported && params) {
      return (
        <View style={Styles.Margin}>
          {Admob.Banner(
            adunits && adunits[index]
              ? adunits[index]
              : Adunits.FIFTEEN_MIDDLE_1,
            undefined,
            params,
          )}
        </View>
      );
    }

    return null;
  }

  // Add margin when has ad inside body
  const Margin = supported ? Styles.MarginAd : Styles.Margin;

  return (
    <View style={[Styles.Content, Styles.Border, Margin]} key={item.date}>
      <Text style={Styles.Forecast}>{item.text}</Text>

      <Quarter icons={item.icons} />

      {RenderAd()}

      <Item
        text={translate('temperature')}
        min={item.temperature.min}
        max={item.temperature.max}
        type="TEMPERATURE"
        mode={1}
      />

      <Item
        text={translate('rain')}
        precipitation={item.rain.precipitation}
        probability={item.rain.probability}
        type="RAIN"
        mode={1}
      />

      <Item
        text={translate('wind')}
        direction={item.wind.direction}
        velocity={item.wind.maxVelocity}
        type="WIND"
      />

      <Item
        text={translate('humidity')}
        min={item.humidity.min}
        max={item.humidity.max}
        type="HUMIDITY"
        mode={1}
      />

      <Item
        text={translate('rainbow')}
        last
        type="RAINBOW"
        probability={item.rainbow}
      />
    </View>
  );
};

export default Content;
