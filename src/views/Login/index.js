/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import React, {useState, useEffect} from 'react';
import {View, ActivityIndicator, Text} from 'react-native';
import {Navigation} from 'react-native-navigation';
import {useDispatch, useSelector} from 'react-redux';

import Colors from '~/lib/Colors';
import Container from '~/components/Container';
import Input from '~/components/Input';
import LinkButton from '~/components/LinkButton';
import LoginButton from '~/components/LoginButton';
import Bar from '~/components/Bar';
import Normalizer from '~/lib/Normalizer';
import {ActionCreators as UserActions} from '~/lib/Store/Ducks/User';

import Analytics, {IndexEvents} from '~/lib/Analytics';
import Navigator from '~/lib/Navigation/Navigator';
import {translate} from '~/lib/I18n';
import {
  NotifyFields,
  NotifyFieldsLength,
  NotifyInvalidEmail,
  NotifyUserNotFound,
  NotifyActivatedAccount,
} from '~/lib/Notify';
import Email from '~/lib/Email';

import Styles from './styles';
import type {LoginProps} from './_types';

const Login = (props: LoginProps): React$Node => {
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
  const [email, setEmail] = useState(null);
  const [password, setPassword] = useState(null);
  const [loading, setLoading] = useState(false);

  // Try Login
  function Signin() {
    if (email && password) {
      if (Email(email)) {
        if (password.length >= 6) {
          setLoading(true);
          dispatch(UserActions.login({email, password}));
        } else {
          NotifyFieldsLength(translate('password'), 6);
        }
      } else {
        NotifyInvalidEmail();
      }
    } else {
      NotifyFields();
    }
  }

  // Forgot password?
  function Forgot(): void {
    Navigator.navigateTo(props.componentId, Navigator.views.RECOVER);
  }

  // Create new account
  function Create(): void {
    IndexEvents.CreateAccountInsideLogin();
    Navigator.navigateTo(props.componentId, Navigator.views.CREATE);
  }

  // Activation code
  function Activation(): void {
    Navigator.navigateTo(props.componentId, Navigator.views.ACTIVATION, {
      email: email || null,
    });
  }

  function Loading() {
    if (loading) {
      return (
        <React.Fragment>
          <ActivityIndicator
            style={Styles.Loading}
            size="large"
            color={Colors.Denim}
          />
          <Text style={Styles.Wait}>{translate('wait')}</Text>
        </React.Fragment>
      );
    } else {
      return (
        <React.Fragment>
          <View style={Styles.Margin}>
            <LoginButton
              text={translate('enter')}
              color={Colors.Denim}
              border={Colors.White}
              callback={Signin}
            />
          </View>

          <LinkButton callback={Forgot} text={translate('forgot-password')} />

          <LinkButton
            callback={Activation}
            text={translate('resend-activation-code')}
          />

          <LinkButton
            callback={Create}
            text={translate('create-account-text')}
          />
        </React.Fragment>
      );
    }
  }

  // Watch user change
  useEffect((): void => {
    if (user && user.id && user.email && user.token && user.name) {
      if (user.activated) {
        setLoading(true);
        Navigator.setStackRoot(props.componentId, Navigator.views.HOME);
      } else {
        setLoading(false);
        NotifyActivatedAccount(Activation);
      }
    } else if (
      user &&
      user.id === null &&
      Email(email || '') &&
      password &&
      password.length >= 6
    ) {
      setLoading(false);
      NotifyUserNotFound();
      dispatch(UserActions.clear());
    }
  }, [user]);

  useEffect(()=>{
    // Analytics
    Analytics.tracker({
    segments: segments[actualCity],
    user: user,
    view: Analytics.Screens.EMAIL_LOGIN,
  });
  },[])

  return (
    <React.Fragment>
      <Bar
        componentId={props.componentId}
        title={translate('login')}
        isModal={props.isModal}
        color={Colors.White}
        titleColor={Colors.Black}
        arrowColor={Colors.Denim}
      />
      <Container color={Colors.White} bar>
        <View style={Styles.Container}>
          <View style={Styles.Form}>
            <Input
              callback={value => setEmail(Normalizer(value))}
              color={Colors.Mercury}
              placeholder={translate('email')}
              value={email}
              type="email"
            />

            <Input
              callback={setPassword}
              color={Colors.Mercury}
              placeholder={translate('password')}
              value={password}
              type="password"
            />

            {Loading()}
          </View>
        </View>
      </Container>
    </React.Fragment>
  );
};

export default Login;
