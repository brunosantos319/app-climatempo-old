import {Alert, default as AsyncStorage} from 'react-native';
import {useDispatch} from 'react-redux';
import {Navigation} from 'react-native-navigation';

import Anonymous from '~/assets/Json/Anonymous.json';

import Logger from '~/lib/Logger';
import {ActionCreators as UserActions} from '~/lib/Store/Ducks/User';

export default (email: string, fn: function, componentId): function => {
  if (email !== Anonymous.email) {
    return fn;
  }

  const dispatch = useDispatch();

  // Make app logout
  function Logout(): Promise<void> {
    try {
      Navigation.mergeOptions(componentId, {
        sideMenu: {
          left: {
            visible: false,
          },
        },
      });

      dispatch(UserActions.clear());
      AsyncStorage.clear().then(() => null);
    } catch (e) {
      Logger.log('Lib -> Anonymous -> Logout:', e);
    }
  }

  // TODO: Added to I18n
  return () => {
    Alert.alert(
      'Aviso',
      'Você está em modo anônimo, para utilizar essa funcionalidade faça o login',
      [
        {
          onPress: Logout,
          text: 'Login',
        },
        {
          onPress: () => null,
          style: 'cancel',
          text: 'Cancelar',
        },
      ],
      {cancelable: false},
    );
  };
};

export const IsAnonymous = email => email === Anonymous.email;
