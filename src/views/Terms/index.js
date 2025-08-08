/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import * as Animatable from 'react-native-animatable';
import React, {useState, useEffect} from 'react';
import {Text, Alert, TouchableOpacity} from 'react-native';
import AsyncStorage from '@react-native-community/async-storage';
import {Navigation} from 'react-native-navigation';

import Container from '~/components/Container';
import Vectors from '~/lib/Vectors';
import Logger from '~/lib/Logger';
import Navigator from '~/lib/Navigation/Navigator';
import Terms from '~/components/Terms';
import {translate} from '~/lib/I18n';

import type {Props} from './_types';
import Styles from './styles';

const {Contract} = Vectors;

const TermsView = (props: Props): React$Node => {
  Navigation.mergeOptions(props.componentId, {
    sideMenu: {
      left: {
        enabled: false,
      },
    },
  });

  // Local variables
  const [accepted, setAccepted] = useState(false);

  // Message user to accept terms and conditions
  function Message(): void {
    Alert.alert(
      translate('warning'),
      translate('terms-message'),
      [{text: 'OK'}],
      {cancelable: false},
    );
  }

  // Open Webview with terms
  function TermsAndConditions(url) {
    Navigator.modal(props.componentId, Navigator.views.CONDITION);
  }

  // Accept terms and condition
  async function Accept() {
    // $FlowFixMe
    await AsyncStorage.setItem('accepted-terms', `${!accepted}`);
    //$FlowFixMe
    setAccepted(!accepted);
  }

  function Next() {
    (async () => {
      try {
        if (accepted) {
          Navigator.setStackRoot(props.componentId, Navigator.views.LOADING);
        } else {
          Message();
        }
      } catch (e) {
        Logger.log('View -> Terms -> Next: ', e);
      }
    })();
  }

  useEffect(() => {
    Alert.alert(
      translate('warning'),
      translate('location-message-prominent'),
      [{text: 'OK'}],
      {cancelable: false},
    );
  }, []);

  return (
    <Container>
      <Animatable.View style={Styles.Container} animation="zoomIn">
        <Contract height={150} width={150} />

        <Text style={Styles.Hello}>{translate('terms-and-conditions')}</Text>
        <Text style={Styles.Text}>
          {translate('terms-and-conditions-message')}
        </Text>

        <Terms
          callback={Accept}
          accepted={accepted}
          componentId={props.componentId}
          text={translate('terms-text')}
          link={translate('terms-and-conditions')}
          linkCallback={TermsAndConditions}
        />

        <TouchableOpacity onPress={Next} style={Styles.Button}>
          <Text style={Styles.TextButton}>{translate('understand')}</Text>
        </TouchableOpacity>
      </Animatable.View>
    </Container>
  );
};

export default TermsView;
