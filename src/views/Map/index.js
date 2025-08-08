/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import React, {useEffect} from 'react';
import {useSelector} from 'react-redux';
import {View, Text, ActivityIndicator} from 'react-native';
import WebView from 'react-native-webview';
import {Navigation} from 'react-native-navigation';
import * as Animatable from 'react-native-animatable';

import Bar from '~/components/Bar';
import Container from '~/components/Container';
import Colors from '~/lib/Colors';
import Analytics from '~/lib/Analytics';
import {translate} from '~/lib/I18n';
import Constants from '~/config/Constants';

import Styles from './styles';
import type {MapProps} from './_types';

const Map = (props: MapProps): React$Node => {
  const user = useSelector(state => state.user);
  const {city: actualCity} = useSelector(state => state.slide);
  const {segments} = useSelector(state => state.ads);

  // Disable drawer menu and set navigation bar
  Navigation.mergeOptions(props.componentId, {
    sideMenu: {
      left: {
        enabled: false,
      },
    },
  });

  function Loading(): React$Node {
    return (
      <View style={Styles.Loading}>
        <View style={Styles.Center}>
          <ActivityIndicator size="large" color={Colors.Denim} />
        </View>
        <Text style={Styles.Text}>{translate('loading')}</Text>
      </View>
    );
  }

  useEffect(()=>{
    // Analytics
    Analytics.tracker({
    segments: segments[actualCity],
    user: user,
    view: Analytics.Screens.MAPS_SATELLITE,
  });
  },[])

  return (
    <React.Fragment>
      <Bar
        componentId={props.componentId}
        title={translate('maps')}
        isModal={props.isModal}
        arrowColor={Colors.White}
      />
      <Container color={Colors.Denim} padding={0}>
        <Animatable.View animation="zoomIn" style={Styles.Container}>
          <WebView
            source={{
              uri: `${Constants.URL_MAP}${props.uri ? props.uri : ''}`,
            }}
            geolocationEnabled={true}
            cacheEnabled={true}
            domStorageEnabled={true}
            javaScriptEnabled={true}
            startInLoadingState={true}
            renderLoading={Loading}
          />
        </Animatable.View>
      </Container>
    </React.Fragment>
  );
};

export default Map;
