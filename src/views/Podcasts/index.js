/**
 * @author Bruno Oliveira <bruno.oliveira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import React,{useEffect} from 'react';
import {useSelector} from 'react-redux';
import WebView from 'react-native-webview';

import Bar from '~/components/Bar';
import Container from '~/components/Container';
import Colors from '~/lib/Colors';
import Analytics from '~/lib/Analytics';
import Constants from '~/config/Constants';
import type {ConditionProps} from './_types';

const Podcasts = (props: ConditionProps): React$Node => {
  const user = useSelector(state => state.user);
  const {city: actualCity} = useSelector(state => state.slide);
  const {segments} = useSelector(state => state.ads);

  useEffect(()=>{
    // Analytics
    Analytics.tracker({
    segments: segments[actualCity],
    user: user,
    view: Analytics.Screens.PODCASTS,
    });
  },[])

  return (
    <React.Fragment>
      <Bar
        componentId={props.componentId}
        title="Podcasts"
        isModal={true}
        arrowColor={Colors.White}
      />
      <Container color={Colors.Denim} padding={0}>
        <WebView
          source={{
            uri: Constants.PODCASTS,
          }}
        />
      </Container>
    </React.Fragment>
  );
};

export default Podcasts;
