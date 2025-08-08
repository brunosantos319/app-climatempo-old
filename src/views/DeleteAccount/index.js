/**
 * @author Bruno Oliveira <bruno.oliveira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import React, {useState, useEffect} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {View, Text, TextInput} from 'react-native';
import {Navigation} from 'react-native-navigation';

import Analytics from '~/lib/Analytics';
import Navigator from '~/lib/Navigation/Navigator';
import Colors from '~/lib/Colors';
import Container from '~/components/Container';
import {translate} from '~/lib/I18n';
import {ActionCreators as AccountActions} from '~/lib/Store/Ducks/Account';
import {NotifySendEmailDeleteAccount} from '~/lib/Notify';

import Bar from '~/components/Bar';
import LoginButton from '~/components/LoginButton';

import type {Props} from './_types';
import Styles from './styles';

const DeleteAccount = (props: Props): React$Node => {
  // Disable drawer menu and set navigation bar
  Navigation.mergeOptions(props.componentId, {
    sideMenu: {
      left: {
        enabled: false,
      },
    },
  });

  // Local variables
  const [Reason, setReason] = useState('');
  const dispatch = useDispatch();
  const isModal = props.isModal || false;
  const user = useSelector(state => state.user);
  const {city: actualCity} = useSelector(state => state.slide);
  const {segments} = useSelector(state => state.ads);

  

  // Save info about user
  function Delete(): void {
    dispatch(AccountActions.delete(Reason));
    NotifySendEmailDeleteAccount();

    setTimeout(() => {
      setReason('');
    }, 1500);
  }

  useEffect(()=>{
    // Analytics
    Analytics.tracker({
    segments: segments[actualCity],
    user: user,
    view: Analytics.Screens.DELETE_ACCOUNT,
  });
  },[])

  return (
    <React.Fragment>
      <Bar
        componentId={props.componentId}
        title={translate('delete-account')}
        isModal={isModal}
        titleColor={Colors.White}
        arrowColor={Colors.White}
      />
      <Container color={Colors.White} bar>
        <View style={Styles.Container}>
          <Text style={[Styles.Phrase, Styles.Bold]}>
            {translate('delete-account-phrase-1')}
          </Text>
          <Text style={Styles.Phrase}>
            {translate('delete-account-phrase-2')}
          </Text>
          <Text style={Styles.Phrase}>
            {translate('delete-account-phrase-3-begin')}
            <Text
              style={Styles.Denim}
              onPress={() =>
                Navigator.modal(props.componentId, Navigator.views.CONDITION)
              }>
              {translate('delete-account-phrase-3-link')}
            </Text>
            {translate('delete-account-phrase-3-end')}
          </Text>
          <Text style={Styles.Text}>
            {translate('delete-account-phrase-4')}
          </Text>
          <Text style={[Styles.Phrase, Styles.Bold]}>
            {translate('delete-account-phrase-5')}
          </Text>
          <Text style={Styles.Text}>{translate('reason')}:</Text>

          <TextInput
            onChangeText={setReason}
            editable
            placeholder={translate('reason-for-exclusion')}
            value={Reason}
            multiline
            maxLength={150}
            style={Styles.Input}
          />

          <LoginButton
            text={translate('delete-account-button')}
            color={Colors.Denim}
            border={Colors.Denim}
            textAlign="center"
            callback={Delete}
          />
        </View>
      </Container>
    </React.Fragment>
  );
};

export default DeleteAccount;
