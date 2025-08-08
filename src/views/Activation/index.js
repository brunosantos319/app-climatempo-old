/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import React, {useState, useEffect} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {View, Image} from 'react-native';
import {Navigation} from 'react-native-navigation';

import Analytics from '~/lib/Analytics';
import Bar from '~/components/Bar';
import Colors from '~/lib/Colors';
import Container from '~/components/Container';
import Email from '~/lib/Email';
import Images from '~/lib/Images';
import Input from '~/components/Input';
import LoginButton from '~/components/LoginButton';
import Navigator from '~/lib/Navigation/Navigator';
import Normalizer from '~/lib/Normalizer';
import {ActionCreators as UserActions} from '~/lib/Store/Ducks/User';
import {NotifyInvalidEmail, NotifyActivationCode} from '~/lib/Notify';
import {translate} from '~/lib/I18n';

import Styles from './styles';
import type {ActivationProps} from './_types';

const Activation = (props: ActivationProps): React$Node => {
  // Disable drawer menu and set navigation bar
  Navigation.mergeOptions(props.componentId, {
    sideMenu: {
      left: {
        enabled: false,
      },
    },
  });

  const dispatch = useDispatch();
  const user = useSelector(state => state.user);
  const {city: actualCity} = useSelector(state => state.slide);
  const {segments} = useSelector(state => state.ads);

  // Local variables
  const [email, setEmail] = useState(props.email || '');



  function Send(): void {
    if (Email(email)) {
      dispatch(UserActions.code(email));
      NotifyActivationCode();
      Navigator.back(props.componentId);
    } else {
      NotifyInvalidEmail();
    }
  }

  useEffect(()=>{
    // Analytics
    Analytics.tracker({
    segments: segments[actualCity],
    user: user,
    view: Analytics.Screens.RESEND_CODE,
  });
  },[])

  return (
    <React.Fragment>
      <Bar
        componentId={props.componentId}
        title={translate('resend-code')}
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
                callback={Send}
              />
            </View>
          </View>
        </View>
      </Container>
    </React.Fragment>
  );
};

export default Activation;
