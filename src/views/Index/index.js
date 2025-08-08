/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import React, {useState, useEffect} from 'react';
import {View, Platform} from 'react-native';
import {Navigation} from 'react-native-navigation';
import {useDispatch, useSelector} from 'react-redux';

import Container from '~/components/Container';
import LoginButton from '~/components/LoginButton';
import Separator from '~/components/Separator';
import LinkButton from '~/components/LinkButton';
import Terms from '~/components/Terms';
import {ActionCreators as UserActions} from '~/lib/Store/Ducks/User';
import {ActionCreators as ControlActions} from '~/lib/Store/Ducks/Control';

import {translate} from '~/lib/I18n';
import Analytics, {IndexEvents} from '~/lib/Analytics';
import Colors from '~/lib/Colors';
import Navigator from '~/lib/Navigation/Navigator';
import Vectors from '~/lib/Vectors';
import GLogin from '~/lib/Google';
import FLogin from '~/lib/Facebook';
import ALogin from '~/lib/Apple';
import {NotifyTerms} from '~/lib/Notify';

import Styles from './styles';
import type {IndexProps} from './_types';

const Index = (props: IndexProps): React$Node => {
  // Disable drawer menu and set navigation bar
  Navigation.mergeOptions(props.componentId, {
    sideMenu: {
      left: {
        enabled: false,
        visible: false,
      },
    },
    topBar: {
      visible: false,
    },
  });

  // Dispatch and location state
  const dispatch = useDispatch();
  const user = useSelector(state => state.user);
  const {loginByEmail, loginBySocial} = useSelector(state => state.control);
  const {city: actualCity} = useSelector(state => state.slide);
  const {segments} = useSelector(state => state.ads);


  // Local variables
  const [acceptedTerms, setAcceptedTerms] = useState(true);

  // Logo svg
  const Logo = Vectors.Blue_logo;

  // Google login
  async function Google() {
    if (acceptedTerms) {
      IndexEvents.LoginGoogle();
      const accessToken = await GLogin.login();

      if (accessToken) {
        dispatch(ControlActions.socialLogin(true));
        dispatch(ControlActions.login(false));
        dispatch(
          UserActions.social({
            providerPlatform: 'google',
            token: accessToken,
            userId: null,
          }),
        );
      }
    } else {
      NotifyTerms();
    }
  }

  // Apple login
  async function Apple() {
    if (acceptedTerms) {
      IndexEvents.LoginApple();
      const data = await ALogin.login();

      if (data) {
        dispatch(ControlActions.socialLogin(true));
        dispatch(ControlActions.login(false));
        dispatch(UserActions.apple({...data}));
      }
    } else {
      NotifyTerms();
    }
  }

  // Facebook login
  async function Facebook() {
    if (acceptedTerms) {
      IndexEvents.LoginFacebook();
      const {accessToken, userID} = await FLogin.login();

      if (accessToken && userID) {
        dispatch(ControlActions.socialLogin(true));
        dispatch(ControlActions.login(false));
        dispatch(
          UserActions.social({
            providerPlatform: 'facebook',
            token: accessToken,
            userId: userID,
          }),
        );
      }
    } else {
      NotifyTerms();
    }
  }

  // Email and password login
  function Login(): void {
    if (acceptedTerms) {
      dispatch(ControlActions.socialLogin(false));
      IndexEvents.PressLogin();
      Navigator.navigateTo(props.componentId, Navigator.views.LOGIN);
    } else {
      NotifyTerms();
    }
  }

  // Create new account
  function Create(): void {
    dispatch(ControlActions.socialLogin(false));
    IndexEvents.CreateAccount();
    Navigator.navigateTo(props.componentId, Navigator.views.CREATE);
  }

  // Open terms and conditions page
  function OpenTermURL(): void {
    Navigator.modal(props.componentId, Navigator.views.CONDITION);
  }

  // Change terms accepted
  function UpdateTerms(): void {
    setAcceptedTerms(!acceptedTerms);
  }

  function RenderAppleLogin() {
    if (Platform.OS === 'ios') {
      return (
        <LoginButton
          text={translate('apple-login')}
          color={Colors.Black}
          border={Colors.Black}
          icon="logo-apple"
          callback={Apple}
        />
      );
    }

    return null;
  }

  // Watch user change
  useEffect((): void => {
    if (
      user &&
      user.id &&
      user.email &&
      user.token &&
      user.name &&
      !loginByEmail &&
      loginBySocial
    ) {
      Navigator.setStackRoot(props.componentId, Navigator.views.HOME);
    }
  }, [user]);

  useEffect(()=>{
    // Analytics
    Analytics.tracker({
    segments: segments[actualCity],
    user: user,
    view: Analytics.Screens.LOGIN,
    });
  },[])

  return (
    <Container color={Colors.White}>
      <View style={Styles.Container}>
        <View style={Styles.Form}>
          {/* $FlowFixMe */}
          <Logo style={Styles.Logo} height={50} width={200} />

          <LoginButton
            text={translate('email-login')}
            color={Colors.Denim}
            border={Colors.White}
            callback={Login}
            icon="md-mail"
          />

          <Separator />

          {/* <LoginButton
            text={translate('facebook-login')}
            color={Colors.Facebook}
            border={Colors.Facebook}
            icon="logo-facebook"
            callback={Facebook}
          /> */}

          <LoginButton
            text={translate('google-login')}
            color={Colors.Google}
            border={Colors.Google}
            icon="logo-google"
            callback={Google}
          />

          {RenderAppleLogin()}

          <Terms
            callback={UpdateTerms}
            accepted={acceptedTerms}
            componentId={props.componentId}
            text={translate('terms-text')}
            link={translate('terms-and-conditions')}
            linkCallback={OpenTermURL}
          />

          <LinkButton
            callback={Create}
            text={translate('create-account-text')}
          />
        </View>
      </View>
    </Container>
  );
};

export default Index;
