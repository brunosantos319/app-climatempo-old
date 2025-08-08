/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import React, {useState, useEffect} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {View, Text, TouchableOpacity} from 'react-native';
import {Navigation} from 'react-native-navigation';

import Container from '~/components/Container';
import Input from '~/components/Input';
import Bar from '~/components/Bar';

import {ActionCreators as PasswordActions} from '~/lib/Store/Ducks/Password';
import Analytics from '~/lib/Analytics';
import Normalizer from '~/lib/Normalizer';
import Colors from '~/lib/Colors';
import {translate} from '~/lib/I18n';
import {
  NotifyFields,
  NotifyFieldsLength,
  NotifyEqualsPassword,
  NotifyDifferentPassword,
  NotifyChangedPassword,
} from '~/lib/Notify';

import Styles from './styles';
import type {AccountProps} from './_types';

const Account = (props: AccountProps): React$Node => {
  // Disable drawer menu and set navigation bar
  Navigation.mergeOptions(props.componentId, {
    sideMenu: {
      left: {
        enabled: false,
      },
    },
  });

  // Dispatch and location state
  const dispatch = useDispatch();
  const user = useSelector(state => state.user);
  const {city: actualCity} = useSelector(state => state.slide);
  const {segments} = useSelector(state => state.ads);

  // Local variables
  const [email, setEmail] = useState(user.email);
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  function Button(): React$Node {
    return (
      <TouchableOpacity style={Styles.RightButtom} onPress={Save}>
        <Text style={Styles.Save}>{translate('save')}</Text>
      </TouchableOpacity>
    );
  }

  // Save informations about user
  function Save(): void {
    if (oldPassword && newPassword && confirmPassword) {
      if (confirmPassword === newPassword) {
        if (newPassword.length >= 6) {
          if (newPassword !== oldPassword) {
            dispatch(
              PasswordActions.change({
                newPass: newPassword,
                oldPass: oldPassword,
                repeatPass: confirmPassword,
              }),
            );
            NotifyChangedPassword();
          } else {
            NotifyEqualsPassword();
          }
        } else {
          NotifyFieldsLength(translate('password'), 6);
        }
      } else {
        NotifyDifferentPassword();
      }
    } else {
      NotifyFields();
    }
  }

  useEffect(()=>{
    //Analytics
    Analytics.tracker({
    segments: segments[actualCity],
    user: user,
    view: Analytics.Screens.ACCOUNT_CONFIG,
  });
  },[])

  return (
    <React.Fragment>
      <Bar
        componentId={props.componentId}
        title={translate('account')}
        isModal={props.isModal}
        titleColor={Colors.White}
        arrowColor={Colors.White}
        right={Button()}
      />
      <Container color={Colors.White}>
        <View style={Styles.Container}>
          <View style={[Styles.MarginBottom, Styles.MarginTop]}>
            <Text style={Styles.Text}>{translate('email')}</Text>
            <Input
              callback={value => setEmail(Normalizer(value))}
              color={Colors.Alabaster}
              value={email}
              type="email"
            />
          </View>

          <View style={Styles.MarginBottom}>
            <Text style={Styles.Text}>{translate('password')}</Text>
            <Input
              callback={setOldPassword}
              color={Colors.Alabaster}
              type="password"
              value={oldPassword}
            />
          </View>

          <View style={Styles.MarginBottom}>
            <Text style={Styles.Text}>{translate('new-password')}</Text>
            <Input
              callback={setNewPassword}
              color={Colors.Alabaster}
              type="password"
              value={newPassword}
            />
          </View>

          <View style={Styles.MarginBottom}>
            <Text style={Styles.Text}>{translate('confirm-password')}</Text>
            <Input
              callback={setConfirmPassword}
              color={Colors.Alabaster}
              type="password"
              value={confirmPassword}
            />
          </View>
        </View>
      </Container>
    </React.Fragment>
  );
};

export default Account;
