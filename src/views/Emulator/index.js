/**
 * @author Raquel Santiago <raquel.santiago@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import React, {useEffect} from 'react';
import {useSelector} from 'react-redux';
import {View, Text} from 'react-native';
import {Navigation} from 'react-native-navigation';

import Colors from '~/lib/Colors';
import Vectors from '~/lib/Vectors';
import {translate} from '~/lib/I18n';
import Analytics from '~/lib/Analytics';
import CustomFonts from '~/lib/CustomFonts';

import type {Node} from 'react';
import type {EmulatorProps} from './_types';
import Styles from './styles';

const {Security} = Vectors;

const Emulator = (props: EmulatorProps): Node => {
  Navigation.mergeOptions(props.componentId, {
    sideMenu: {
      left: {
        enabled: false,
      },
    },
  });

  const user = useSelector(state => state.user);
  const {city: actualCity} = useSelector(state => state.slide);
  const {segments} = useSelector(state => state.ads);

  useEffect(()=>{
    // Analytics
    Analytics.tracker({
    segments: segments[actualCity],
    user: user,
    view: Analytics.Screens.EMULATOR,
  });
  },[])

  return (
    <View style={Styles.Container}>
      <View style={Styles.Fonts}>
        <CustomFonts
          style={Styles.Logo}
          color={Colors.White}
          name="logo"
          size={40}
        />
        <View style={Styles.Center}>
          <Security width={100} height={100} />
        </View>
        <Text style={Styles.Message}>{translate('security-message')}</Text>
      </View>
    </View>
  );
};

export default Emulator;
