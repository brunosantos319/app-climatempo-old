/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import React, {useState, useEffect} from 'react';
import {View, Text, TouchableOpacity, Linking} from 'react-native';
import {Navigation} from 'react-native-navigation';
import {useSelector, useDispatch} from 'react-redux';

import Analytics, {ReportsEvents} from '~/lib/Analytics';
import Bar from '~/components/Bar';
import Colors from '~/lib/Colors';
import {translate} from '~/lib/I18n';
import Constants from '~/config/Constants';
import Logger from '~/lib/Logger';
import {ActionCreators as ReportActions} from '~/lib/Store/Ducks/Report';

import Styles from './styles';
import type {Props} from './_types';

const Reports = (props: Props): React$Node => {
  const dispatch = useDispatch();
  const {locale} = useSelector(state => state.location);
  const [status, setStatus] = useState(false);
  const user = useSelector(state => state.user);
  const {city: actualCity} = useSelector(state => state.slide);
  const {segments} = useSelector(state => state.ads);

  

  function Report(isRain: boolean): void {
    isRain ? ReportsEvents.ReportYes() : ReportsEvents.ReportNo();

    dispatch(
      ReportActions.rain({
        answer: isRain,
        city: locale.name,
        uf: locale.uf,
      }),
    );
    const timeout = setTimeout(() => {
      setStatus(true);
      ReportsEvents.ReportSuccess();
      return () => {
        clearTimeout(timeout);
      };
    }, 500);
  }

  function Back() {
    ReportsEvents.ReportBack();
    Navigation.dismissModal(props.componentId);
  }

  async function Redirect(): Promise<void> {
    try {
      await Linking.openURL(Constants.PEDAGUA_URL);
    } catch (error) {
      Logger.log('Views -> Reports -> Redirect: ', error);
    } finally {
      Back();
    }
  }

  function RenderReport(): React$Node {
    return (
      <React.Fragment>
        <Text style={Styles.Cloud}>🌧️</Text>
        <Text style={Styles.Title}>
          {translate('rain-on-your-city').replace(
            '${city}',
            `${locale.name} - ${locale.uf}`,
          )}
        </Text>
        <Text style={Styles.Message}>{translate('report-rain-message')}</Text>
        <View style={Styles.Block}>
          <TouchableOpacity style={Styles.Button} onPress={() => Report(false)}>
            <Text style={Styles.Text}>{translate('no')}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={Styles.Button} onPress={() => Report(true)}>
            <Text style={Styles.Text}>{translate('yes')}</Text>
          </TouchableOpacity>
        </View>
      </React.Fragment>
    );
  }

  function RenderMessage(): React$Node {
    return (
      <React.Fragment>
        <Text style={Styles.Cloud}>👍</Text>
        <Text style={Styles.SuccessMessage}>{translate('success-report')}</Text>
        <Text style={Styles.Title}>{translate('pedagua-message')}</Text>
        <View style={Styles.Center}>
          <TouchableOpacity style={Styles.Button2} onPress={Redirect}>
            <Text style={Styles.Text}>{translate('ok-download-pedagua')}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={Styles.Link} onPress={Back}>
            <Text style={Styles.TextLink}>
              {translate('no-download-pedagua')}
            </Text>
          </TouchableOpacity>
        </View>
      </React.Fragment>
    );
  }

  useEffect(()=>{
    // Analytics
    Analytics.tracker({
    segments: segments[actualCity],
    user: user,
    view: Analytics.Screens.REPORT_RAIN,
    });
  },[])

  return (
    <React.Fragment>
      <Bar
        componentId={props.componentId}
        title={translate('report-rain')}
        isModal={true}
        arrowColor={Colors.White}
      />
      <View style={Styles.Box}>
        {status ? RenderMessage() : RenderReport()}
      </View>
    </React.Fragment>
  );
};

export default Reports;
