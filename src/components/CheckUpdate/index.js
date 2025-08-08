/**
 * @author Bruno Henrique <bruno.oliveira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */

import React, {useState, useEffect} from 'react';
import {View, TouchableOpacity, Linking, Text, Platform} from 'react-native';
import VersionCheck from 'react-native-version-check';
import RemoteConfig from '@react-native-firebase/remote-config';

import Modal from 'react-native-modal';
import FeatherIcon from 'react-native-vector-icons/Feather';

import {translate} from '~/lib/I18n';
import Vectors from '~/lib/Vectors';
import Colors from '~/lib/Colors';
import Logger from '~/lib/Logger';
import Constants from '~/config/Constants';

import Styles from './styles';

export default (): React$Node => {
  const [modeOne, setModeOne] = useState(false);
  const [modeTwo, setModeTwo] = useState(false);
  const [latestVersion, setLatestVersion] = useState('');
  const {Update, Warning} = Vectors;

  // Open external url
  function Redirect(): void {
    try {
      Close();
      Linking.openURL(
        Platform.select({
          android: Constants.GOOGLE_STORE,
          ios: Constants.APPLE_STORE,
        }),
      );
    } catch (e) {
      Logger.log('Components -> UpdateMessaging -> redirect:', e);
    }
  }

  // Close modal
  function Close() {
    setModeOne(false);
    setModeTwo(false);
  }

  // Calc version value
  function Reducer(ac: number, value: number, index: number): number {
    if (index === 0) {
      return value * 100 + ac;
    } else if (index === 1) {
      return value * 10 + ac;
    }
    return ac + value;
  }

  // Listen for new messages
  async function Check(force: number, version: string): Promise<void> {
    const current = await VersionCheck.getCurrentVersion();
    const latest = await VersionCheck.getLatestVersion();

    const currentTmp = current.split('.').map(Number).reduce(Reducer, 0);
    const latestTmp = latest.split('.').map(Number).reduce(Reducer, 0);
    const forceTmp = version.split('.').map(Number).reduce(Reducer, 0);

    if (force && currentTmp < forceTmp) {
      setModeTwo(true);
    } else if (currentTmp < latestTmp) {
      setModeOne(true);
    }

    setLatestVersion(latest);
  }

  useEffect(() => {
    (async () => {
      try {
        await RemoteConfig().fetch(0);
        const {force, version} = JSON.parse(
          RemoteConfig().getString('force_update'),
        );
        await Check(force, version);
      } catch (e) {
        Logger.log('Lib -> CheckUpdate -> Remote Config: ', e);
      }
    })();
  }, []);

  /**
   * Render modal
   */
  return (
    <React.Fragment>
      {/* suggest update */}
      <Modal isVisible={modeOne} backdropOpacity={0.95} style={Styles.Center}>
        <View style={Styles.Modal}>
          <React.Fragment>
            <TouchableOpacity onPress={Close}>
              <FeatherIcon
                color={Colors.Gray}
                name="x"
                size={25}
                style={Styles.Right}
              />
            </TouchableOpacity>
            <View style={Styles.Center}>
              <Warning width={100} height={100} />
              <Text style={Styles.Text}>
                {translate('update-message').replace(
                  '${version}',
                  latestVersion,
                )}
              </Text>
              <Text style={Styles.Text}>Gostaria de atualizar agora?</Text>
              <View style={Styles.BoxButton}>
                <TouchableOpacity onPress={Close} style={Styles.ButtonModeOne}>
                  <Text style={Styles.TextButton}>
                    {translate('update-after')}
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={Redirect}
                  style={Styles.ButtonModeOne}>
                  <Text style={Styles.TextButton}>
                    {translate('update-now')}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </React.Fragment>
        </View>
      </Modal>

      {/* Force update */}
      <Modal isVisible={modeTwo} backdropOpacity={0.9} style={Styles.Center}>
        <View style={Styles.Modal}>
          <React.Fragment>
            <View style={Styles.Center}>
              <Update width={80} height={80} />
              <Text style={Styles.Text}>
                {translate('phrase-update-mode-two')}
              </Text>
              <View style={Styles.BoxButton}>
                <TouchableOpacity
                  onPress={Redirect}
                  style={Styles.ButtonModeTwo}>
                  <Text style={Styles.TextButton}>
                    {translate('update-now')}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </React.Fragment>
        </View>
      </Modal>
    </React.Fragment>
  );
};
