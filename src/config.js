/* eslint-disable no-console */
/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 *
 */
import RemoteConfig from '@react-native-firebase/remote-config';
import {LogBox} from 'react-native';
import {enableAllPlugins} from 'immer';

import './config/reactotron';
import Router from './lib/Navigation/Router';
import Typography from './lib/Typography';

// Immer compatibility
enableAllPlugins();

// Load default fonts config
Typography();

// Start app routes
Router.initialize();

// Remote config default values
RemoteConfig()
  .setDefaults({force_update: JSON.stringify({force: 0, version: '6.0.49'})})
  .then(() => console.log('Default values set.'))
  .then(() => RemoteConfig().fetchAndActivate());

// Dev config
if (__DEV__) {
  LogBox.ignoreLogs([
    'Warning: React has detected a change in the order of Hooks called by Menu.',
    'VirtualizedLists should never be nested',
    'messaging_ios_auto_register_for_remote_messages',
    'Cannot update a component from inside the function body of a different component.',
    'Failed prop type: Invalid prop `touchableComponent` of type `object` supplied to `Accordion`, expected `function`.',
    'Picker has been extracted from react-native core and will be removed in a future release. It can now be installed and imported from',
    'componentWillReceiveProps has been renamed, and is not recommended for use. See https://fb.me/react-unsafe-component-lifecycles for details.',
    'No stops in gradient',
  ]);
}
