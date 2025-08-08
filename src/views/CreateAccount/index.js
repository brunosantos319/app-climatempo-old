/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @author Bruno Oliveira <bruno.oliveira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import React, {useState, useEffect} from 'react';
import {View, Linking} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';

import Container from '~/components/Container';
import Input from '~/components/Input';
import LoginButton from '~/components/LoginButton';
import Bar from '~/components/Bar';
import Terms from '~/components/Terms';

import Colors from '~/lib/Colors';
import Analytics from '~/lib/Analytics';
import Normalizer from '~/lib/Normalizer';
import Navigator from '~/lib/Navigation/Navigator';
import {translate} from '~/lib/I18n';
import {
  NotifyCreateAccount,
  NotifyTerms,
  NotifyFields,
  NotifyFieldsLength,
  NotifyInvalidEmail,
} from '~/lib/Notify';
import Email from '~/lib/Email';
import {ActionCreators as UserActions} from '~/lib/Store/Ducks/User';
import {ActionCreators as ControlActions} from '~/lib/Store/Ducks/Control';

import Styles from './styles';
import Constants from '~/config/Constants';
import type {CreateAccountProps} from './_types';

const CreateAccount = (props: CreateAccountProps): React$Node => {
  // Dispatch and location state
  const dispatch = useDispatch();
  const {loginByEmail} = useSelector(state => state.control);
  const user = useSelector(state => state.user);
  const {city: actualCity} = useSelector(state => state.slide);
  const {segments} = useSelector(state => state.ads);

  // Local variables
  const [name, setName] = useState(null);
  const [email, setEmail] = useState(null);
  const [password, setPassword] = useState(null);
  const [acceptedTerms, setAcceptedTerms] = useState(false);

  

  // Create new account
  function Create(e): void {
    if (email && name && password) {
      if (password.length >= 6) {
        if (Email(email)) {
          if (acceptedTerms) {
            dispatch(ControlActions.login(!loginByEmail));
            dispatch(UserActions.create({email, name, password}));
            Navigator.setStackRoot(props.componentId, Navigator.views.LOGIN);
            NotifyCreateAccount();
          } else {
            NotifyTerms();
          }
        } else {
          NotifyInvalidEmail();
        }
      } else {
        NotifyFieldsLength(translate('password'), 6);
      }
    } else {
      NotifyFields();
    }
  }

  // Open terms and conditions page
  function OpenTermURL(): void {
    Analytics.tracker({
      segments: segments[actualCity],
      user: user,
      view: Analytics.Screens.TERMS,
    });
    Linking.openURL(Constants.TERMS);
  }

  // Change terms accepted
  function UpdateTerms(): void {
    setAcceptedTerms(!acceptedTerms);
  }

  useEffect(()=>{
    //Analytics
    Analytics.tracker({
    segments: segments[actualCity],
    user: user,
    view: Analytics.Screens.CREATE_ACCOUNT,
  });
  },[])

  return (
    <React.Fragment>
      <Bar
        componentId={props.componentId}
        title={translate('register')}
        isModal={props.isModal}
        color={Colors.White}
        titleColor={Colors.Black}
        arrowColor={Colors.Denim}
      />
      <Container color={Colors.White} bar>
        <View style={Styles.Container}>
          <View style={Styles.Form}>
            <Input
              color={Colors.Mercury}
              callback={setName}
              placeholder={translate('name')}
              value={name}
              type="name"
            />

            <Input
              color={Colors.Mercury}
              callback={value => setEmail(Normalizer(value))}
              placeholder={translate('email')}
              value={email}
              type="email"
            />

            <Input
              color={Colors.Mercury}
              callback={setPassword}
              placeholder={translate('password')}
              value={password}
              type="password"
            />

            <View style={Styles.Margin}>
              <LoginButton
                text={translate('sign-up')}
                color={Colors.Denim}
                border={Colors.White}
                callback={Create}
              />
            </View>

            <Terms
              callback={UpdateTerms}
              accepted={acceptedTerms}
              componentId={props.componentId}
              text={translate('terms-text')}
              link={translate('terms-and-conditions')}
              linkCallback={OpenTermURL}
            />
          </View>
        </View>
      </Container>
    </React.Fragment>
  );
};

export default CreateAccount;
