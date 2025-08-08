/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import React from 'react';
import {Navigation} from 'react-native-navigation';
import {Provider} from 'react-redux';
import {gestureHandlerRootHOC} from 'react-native-gesture-handler';
import {Store} from '~/lib/Store/Store';

import About from '~/views/About';
import Account from '~/views/Account';
import Activation from '~/views/Activation';
import Condition from '~/views/Condition';
import Config from '~/views/Config';
import CreateAccount from '~/views/CreateAccount';
import DeleteAccount from '~/views/DeleteAccount';
import Emulator from '~/views/Emulator';
import Favorites from '~/views/Favorites';
import Find from '~/views/Search';
import Health from '~/views/Health';
import Home from '~/views/Home';
import Index from '~/views/Index';
import Loading from '~/views/Loading';
import Location from '~/views/Location';
import Login from '~/views/Login';
import Map from '~/views/Map';
import Menu from '~/components/Menu';
import Notifications from '~/views/Notifications';
import Personalizer from '~/views/Personalizer';
import Podcasts from '~/views/Podcasts';
import Premium from '~/views/Premium';
import Profile from '~/views/Profile';
import RecoverPassword from '~/views/RecoverPassword';
import Reports from '~/views/Reports';
import Suggestions from '~/views/Suggestions';
import Terms from '~/views/Terms';

import Navigator from './Navigator';

class Register {
  static init() {
    const views = [
      {
        Name: Navigator.views.LOADING,
        View: Loading,
      },
      {
        Name: Navigator.views.FIND,
        View: Find,
      },
      {
        Name: Navigator.views.HOME,
        View: Home,
      },
      {
        Name: Navigator.views.HEALTH,
        View: Health,
      },
      {
        Name: Navigator.views.TERMS,
        View: Terms,
      },
      {
        Name: Navigator.views.FAVORITES,
        View: Favorites,
      },
      {
        Name: Navigator.views.NOTIFICATIONS,
        View: Notifications,
      },
      {
        Name: Navigator.views.PERSONALIZER,
        View: Personalizer,
      },
      {
        Name: Navigator.views.PREMIUM,
        View: Premium,
      },
      {
        Name: Navigator.views.SUGGESTIONS,
        View: Suggestions,
      },
      {
        Name: Navigator.views.ACCOUNT,
        View: Account,
      },
      {
        Name: Navigator.views.PODCASTS,
        View: Podcasts,
      },
      {
        Name: Navigator.views.MAP,
        View: Map,
      },
      {
        Name: Navigator.views.CONDITION,
        View: Condition,
      },
      {
        Name: Navigator.views.LOGIN,
        View: Login,
      },
      {
        Name: Navigator.views.RECOVER,
        View: RecoverPassword,
      },
      {
        Name: Navigator.views.CREATE,
        View: CreateAccount,
      },
      {
        Name: Navigator.views.CONFIG,
        View: Config,
      },
      {
        Name: Navigator.views.INDEX,
        View: Index,
      },
      {
        Name: Navigator.views.LOCATION,
        View: Location,
      },
      {
        Name: Navigator.views.PROFILE,
        View: Profile,
      },
      {
        Name: Navigator.views.MENU,
        View: Menu,
      },
      {
        Name: Navigator.views.ABOUT,
        View: About,
      },
      {
        Name: Navigator.views.DELETE_ACCOUNT,
        View: DeleteAccount,
      },
      {
        Name: Navigator.views.ACTIVATION,
        View: Activation,
      },
      {
        Name: Navigator.views.REPORTS,
        View: Reports,
      },
      {
        Name: Navigator.views.EMULATOR,
        View: Emulator,
      },
    ];

    views.map(({Name, View}: Object): Object => {
      return Navigation.registerComponent(Name, () =>
        gestureHandlerRootHOC(
          props => (
            <Provider store={Store}>
              <View {...props} />
            </Provider>
          ),
          () => View,
        ),
      );
    });
  }
}

export default Register;
