/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import React from 'react';
import {
  View,
  Text,
  Image,
  Dimensions,
  RefreshControl,
  ScrollView,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {walkthroughable, CopilotStep} from 'react-native-copilot';
import {useDispatch} from 'react-redux';

import MetaImage from '~/components/MetaImage';
import Ad from '~/components/Ad';
import {ActionCreators as LocalesActions} from '~/lib/Store/Ducks/Locales';
import Constants from '~/config/Constants';
import Gradients from '~/lib/Gradients';
import {translate} from '~/lib/I18n';
import Images from '~/lib/Images';
import Vectors from '~/lib/Vectors';
import Wait from '~/lib/Wait';
import Styles from './styles';

import type {SlideProps} from './_types';

const {height} = Dimensions.get('window');
const CopilotView = walkthroughable(View);

export default (props: SlideProps): React$Node => {
  const dispatch = useDispatch();
  const [refreshing, setRefreshing] = React.useState(false);
  const Moment = Vectors.Moment[props.city.icon];

  // Call data refresh
  function Refresh(): void {
    setRefreshing(true);
    Wait(2000).then(() => setRefreshing(false));
    dispatch(LocalesActions.refresh());
  }

  // Render update field
  function RenderUpdate(): React$Node | null {
    if (height >= Constants.BREAK_POINT) {
      return (
        <View style={[Styles.Row, Styles.AlignItems]}>
          {/* $FlowFixMe */}
          <Image style={Styles.UpdatedImage} source={Images.Updated} />
          <Text style={Styles.InfoText}>{props.city.date}</Text>
        </View>
      );
    }

    return null;
  }

  return (
    <LinearGradient colors={Gradients[props.city.icon]} style={Styles.SlideBox}>
      <ScrollView
        contentContainerStyle={Styles.SlideBox}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={Refresh} />
        }>
        <React.Fragment>
          <CopilotStep text={translate('tour-slide')} order={4} name="slide">
            <CopilotView style={Styles.ContainerInfos}>
              <View style={Styles.TemperatureCard}>
                <Text style={Styles.Temperature}>
                  {props.city.temperatureNow}º
                </Text>
              </View>
              <View style={Styles.IconCard}>
                {/* $FlowFixMe */}
                <Moment height={90} style={Styles.Image} />
              </View>
              <View style={Styles.InfoCard}>
                <View style={[Styles.Row, Styles.AlignItems]}>
                  {/* $FlowFixMe */}
                  <Image style={Styles.CloudImage} source={Images.Cloud} />
                  <Text style={Styles.InfoText}>{props.city.shortPhrase}</Text>
                </View>
                <View style={[Styles.Row, Styles.AlignItems]}>
                  {/* $FlowFixMe */}
                  <Image style={Styles.ThermalImage} source={Images.Thermal} />
                  <Text style={Styles.InfoText}>{`${translate('sensation')} ${
                    props.city.thermalSensation
                  }º`}</Text>
                </View>

                {RenderUpdate()}
              </View>
            </CopilotView>
          </CopilotStep>
          <Ad
            localeId={props.city.localeId}
            childrenStyle={Styles.MetaBox}
            small={false}
            segments={props.segments}
            childrenHeight={Constants.AD_HEIGHT}>
            <MetaImage
              localeId={props.city.localeId}
              condition={props.city.icon}
            />
          </Ad>
        </React.Fragment>
      </ScrollView>
    </LinearGradient>
  );
};
