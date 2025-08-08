/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import React, {useState, useEffect} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {View, Image} from 'react-native';
import {Navigation} from 'react-native-navigation';

import Container from '~/components/Container';
import Colors from '~/lib/Colors';
import Input from '~/components/Input';
import LoginButton from '~/components/LoginButton';
import Bar from '~/components/Bar';
import Normalizer from '~/lib/Normalizer';

import Anonymous from '~/assets/Json/Anonymous.json';
import Navigator from '~/lib/Navigation/Navigator';
import Analytics from '~/lib/Analytics';
import {translate} from '~/lib/I18n';
import Images from '~/lib/Images';
import {
  NotifyInvalidEmail,
  NotifyEmailSent,
  NotifyEmailNotFound,
} from '~/lib/Notify';

import Email from '~/lib/Email';
import {ActionCreators as PasswordActions} from '~/lib/Store/Ducks/Password';

import Styles from './styles';
import type {RecoverPasswordProps} from './_types';

const RecoverPassWord = (props: RecoverPasswordProps): React$Node => {
  // Disable drawer menu and set navigation bar
  Navigation.mergeOptions(props.componentId, {
    sideMenu: {
      left: {
        enabled: false,
      },
    },
  });

  const dispatch = useDispatch();
  const {id} = useSelector(state => state.password);
  const user = useSelector(state => state.user);
  const {city: actualCity} = useSelector(state => state.slide);
  const {segments} = useSelector(state => state.ads);

  // Local variables
  const [email, setEmail] = useState('');

  function Recover(): void {
    if (Email(email)) {
      dispatch(PasswordActions.recover(email));
    } else {
      NotifyInvalidEmail();
    }
  }

  // Check email recover id was changed
  useEffect(() => {
    if (Email(email) && id && id !== Anonymous.id) {
      NotifyEmailSent(email);
      // $FlowFixMe
      dispatch(PasswordActions.finally({id: undefined}));
      Navigator.setStackRoot(props.componentId, Navigator.views.INDEX);
    } else if (Email(email) && id === undefined) {
      NotifyEmailNotFound();
      // $FlowFixMe
      dispatch(PasswordActions.finally({id: undefined}));
    }
  }, [id]);

  useEffect(()=>{
    // Analytics
    Analytics.tracker({
    segments: segments[actualCity],
    user: user,
    view: Analytics.Screens.RECOVER_PASSWORD,
    });
  },[])

  return (
    <React.Fragment>
      <Bar
        componentId={props.componentId}
        title={translate('recover-password')}
        isModal={props.isModal}
        color={Colors.White}
        titleColor={Colors.Black}
        arrowColor={Colors.Denim}
      />
      <Container color={Colors.White} bar>
        {/* $FlowFixMe */}
        <Image style={Styles.Logo} source={Images.Logo} />

        <View style={Styles.Container}>
          <View style={Styles.Form}>
            <Input
              callback={value => setEmail(Normalizer(value))}
              color={Colors.Mercury}
              placeholder={translate('email')}
              value={email}
              type="email"
            />

            <View style={Styles.Margin}>
              <LoginButton
                text={translate('send')}
                color={Colors.Denim}
                border={Colors.White}
                callback={Recover}
              />
            </View>
          </View>
        </View>
      </Container>
    </React.Fragment>
  );
};

export default RecoverPassWord;
