/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import React, {useEffect} from 'react';
import {useSelector} from 'react-redux';
import {Navigation} from 'react-native-navigation';
import {View} from 'react-native';

import Analytics, {MenuEvents} from '~/lib/Analytics';
import Navigator from '~/lib/Navigation/Navigator';
import Colors from '~/lib/Colors';
import {translate} from '~/lib/I18n';
import Container from '~/components/Container';
import LinkItem from '~/components/LinkItem';
import Bar from '~/components/Bar';

import Styles from './styles';
import type {ConfigProps} from './_types';

const Config = (props: ConfigProps): React$Node => {
  // Disable drawer menu and set navigation bar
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

 

  function About() {
    MenuEvents.EventAbout();
    Navigator.navigateTo(props.componentId, Navigator.views.ABOUT);
  }

  function Account() {
    Navigator.navigateTo(props.componentId, Navigator.views.ACCOUNT);
  }

  // function Doubts() {
  //   Navigator.navigateTo(props.componentId, Navigator.views.ABOUT);
  // }

  function Suggestions() {
    MenuEvents.EventSuggestions();
    Navigator.navigateTo(props.componentId, Navigator.views.SUGGESTIONS);
  }

  // Go to Terms
  function Terms(): void {
    Navigator.modal(props.componentId, Navigator.views.CONDITION);
  }

  function RenderAccount(): React$Node {
    if (user.provider === 'email') {
      return (
        <LinkItem
          callback={Account}
          text={translate('account-config')}
          icon="cog"
        />
      );
    }
    return null;
  }

  useEffect(()=>{
    // Analytics
    Analytics.tracker({
    segments: segments[actualCity],
    user: user,
    view: Analytics.Screens.CONFIG,
  });
  },[])

  return (
    <React.Fragment>
      <Bar
        componentId={props.componentId}
        title={translate('config')}
        isModal={props.isModal}
        titleColor={Colors.White}
        arrowColor={Colors.White}
      />
      <Container color={Colors.White} padding={0}>
        <View style={Styles.Container}>
          <View>
            {RenderAccount()}
            <LinkItem
              callback={About}
              text={translate('change-registration-data')}
              icon="user-alt"
            />
            <LinkItem
              callback={Suggestions}
              text={translate('suggestions')}
              icon="chat-processing"
            />
            {/* <LinkItem
              callback={Doubts}
              text={translate('doubts')}
              icon="md-help-circle"
            /> */}
            <LinkItem
              callback={Terms}
              text={translate('use-terms')}
              icon="checkcircle"
            />
          </View>
        </View>
      </Container>
    </React.Fragment>
  );
};

export default Config;
