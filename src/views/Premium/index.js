/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import React, {useEffect} from 'react';
import {useSelector} from 'react-redux';
import {View, Text} from 'react-native';

import Container from '~/components/Container';
import Colors from '~/lib/Colors';
import Analytics from '~/lib/Analytics';
import Bar from '~/components/Bar';
import {translate} from '~/lib/I18n';

import Styles from './styles';
import type {PremiumProps} from './_types';

const Premium = (props: PremiumProps): React$Node => {
  const user = useSelector(state => state.user);
  const {city: actualCity} = useSelector(state => state.slide);
  const {segments} = useSelector(state => state.ads);

  useEffect(()=>{
    // Analytics
    Analytics.tracker({
    segments: segments[actualCity],
    user: user,
    view: Analytics.Screens.PREMIUM,
    });
  },[])

  return (
    <React.Fragment>
      <Bar
        componentId={props.componentId}
        title={translate('premium')}
        isModal={props.isModal}
      />
      <Container color={Colors.Denim} padding={0}>
        <View style={Styles.Container}>
          <Text>Premium</Text>
        </View>
      </Container>
    </React.Fragment>
  );
};

export default Premium;
