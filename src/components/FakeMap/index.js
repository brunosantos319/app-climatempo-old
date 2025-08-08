/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  Linking,
  Platform,
} from 'react-native';

import {TabsEvents} from '~/lib/Analytics';
import {translate} from '~/lib/I18n';
import Images from '~/lib/Images';
import Vectors from '~/lib/Vectors';
import Logger from '~/lib/Logger';

import type {MapProps} from './_types';
import Styles from './styles';

const FakeMap = (props: MapProps): React$Node => {
  const Search = Vectors.Search;

  async function Map() {
    try {
      TabsEvents.TrackFakeMap(props.type);
      const link = Platform.select({
        android:
          'https://www.climatempo.com.br/mapas?utm_source=app-climatempo&utm_medium=productui&utm_campaign=internal-androidapp-navigation&utm_content=mainmenu-item',
        ios: 'https://www.climatempo.com.br/mapas?utm_source=app-climatempo&utm_medium=productui&utm_campaign=internal-iosapp-navigation&utm_content=mainmenu-item',
      });
      await Linking.openURL(link);
    } catch (error) {
      Logger.log('Components -> FakeMap -> Maps: ', error);
    }
    //Navigator.modal(props.componentId, Navigator.views.MAP);
  }

  return (
    <TouchableOpacity onPress={Map} style={Styles.Full}>
      {/*
        $FlowFixMe: Literal types are meant to be treated as atomic units, not got at runtime.
        Flow doesn't understand that react-native make a cache from image url as number and it do app more fast.
      */}
      <Image style={Styles.Image} source={Images.Map} />
      <View style={Styles.Container}>
        <View style={Styles.Box}>
          <Text style={Styles.Explore}>{translate('explore')}</Text>
          <Search width={18} height={18} />
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default FakeMap;
