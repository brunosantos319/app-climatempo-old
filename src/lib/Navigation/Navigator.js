/**
 * @author Fábio Pereira <fabio.pereira.gti@gmail.com>
 * @copyright Climatempo
 * @flow
 */
import {Navigation} from 'react-native-navigation';
import routerMap from './Dictionary';
import Logger from '~/lib/Logger';

class Navigator {
  static views: Object = {
    ...routerMap,
  };

  /**
   * navigateToAndSetStackRoot
   * @param from
   * @param to
   * @param props
   * @return {void}
   */
  static setStackRoot(from: string, to: string, props: any = {}): void {
    (async () => {
      try {
        await Navigation.setStackRoot(from, {
          component: {
            name: to,
            options: {
              animations: {
                setStackRoot: {
                  enabled: true,
                },
              },
              layout: {
                orientation: ['portrait'],
              },
              statusBar: {
                style: 'default',
              },
              topBar: {
                visible: false,
              },
            },
          },
        });
      } catch (e) {
        Logger.log('Lib -> Navigation -> setStackRoot:', e);
      }
    })();
  }

  /**
   * navigateTo
   * @param from
   * @param to
   * @param props
   * @return {void}
   */
  static navigateTo(from: string, to: string, props: any = {}): void {
    (async () => {
      try {
        await Navigation.push(from, {
          component: {
            name: to,
            options: {
              statusBar: {
                style: 'default',
              },
              topBar: {
                visible: false,
              },
            },
            passProps: {
              ...props,
              isModal: false,
            },
          },
        });
      } catch (e) {
        Logger.log('Lib -> Navigation -> navigateTo:', e);
      }
    })();
  }

  /**
   * navigateTo
   * @param from
   * @param to
   * @param props
   * @return {void}
   */
  static modal(from: string, to: string, props: any = {}): void {
    (async () => {
      try {
        await Navigation.showModal({
          stack: {
            children: [
              {
                component: {
                  name: to,
                  options: {
                    modalPresentationStyle: 'fullScreen',
                    topBar: {
                      visible: false,
                    },
                  },
                  passProps: {
                    ...props,
                    componentId: to,
                    isModal: true,
                  },
                },
              },
            ],
          },
        });
      } catch (e) {
        Logger.log('Lib -> Navigation -> modal:', e);
      }
    })();
  }

  static back(from: string): void {
    (async () => {
      try {
        await Navigation.pop(from);
      } catch (e) {
        Logger.log('Lib -> Navigation -> back:', e);
      }
    })();
  }
}

export default Navigator;
