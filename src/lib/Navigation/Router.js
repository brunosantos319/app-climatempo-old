/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import {Dimensions} from 'react-native';
import {Navigation} from 'react-native-navigation';
import Colors from '~/lib/Colors';
import Navigator from './Navigator';
import Register from './Register';

class Router {
  static initialize(): any {
    Register.init();
    return Navigation.events().registerAppLaunchedListener(() => {
      Navigation.setDefaultOptions({
        navigationBar: {
          backgroundColor: Colors.Blue,
        },
        statusBar: {
          backgroundColor: Colors.Blue,
          style: 'light',
          visible: true,
        },
      });

      Navigation.setRoot({
        root: {
          sideMenu: {
            center: {
              stack: {
                children: [
                  {
                    component: {
                      name: Navigator.views.LOADING,
                    },
                  },
                ],
                options: {
                  layout: {
                    orientation: ['portrait'],
                  },
                  topBar: {
                    visible: false,
                  },
                },
              },
            },
            left: {
              component: {
                name: Navigator.views.MENU,
              },
            },
            options: {
              sideMenu: {
                left: {
                  width: Dimensions.get('window').width * 0.8,
                },
              },
            },
          },
        },
      }).then(() => null);
    });
  }
}

export default Router;
