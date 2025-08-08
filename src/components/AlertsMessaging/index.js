/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import FeatherIcon from 'react-native-vector-icons/Feather';
import messaging from '@react-native-firebase/messaging';
import Modal from 'react-native-modal';
import React, {useState, useEffect} from 'react';
import {useDispatch} from 'react-redux';
import {View, TouchableOpacity, TextInput, Text} from 'react-native';

import {ActionCreators as AlertsActions} from '~/lib/Store/Ducks/Alerts';
import {NotifySendAlertComment} from '~/lib/Notify';
import Button from '~/components/SecundaryButton';
import Colors from '~/lib/Colors';
import Logger from '~/lib/Logger';
import {translate} from '~/lib/I18n';

import Styles from './styles';

export default (): React$Node => {
  const dispatch = useDispatch();
  const [id, setId] = useState(null);
  const [visible, setVisible] = useState(false);
  const [comment, setComment] = useState('');

  /**
   * Close modal
   */
  function close(): void {
    if (id) {
      dispatch(AlertsActions.feedback({comment: null, messageId: id}));
    }
    setVisible(false);
  }

  /**
   * Handle new messages
   * @return {Promise<void>}
   */
  function handler(message: any): void {
    if (
      message &&
      message.data &&
      message.data.messageId &&
      message.data.type === 'alert'
    ) {
      const {messageId} = message.data;
      setId(messageId);
      setVisible(true);
    }
  }

  function Send(): void {
    if (comment && comment.length >= 80 && id) {
      dispatch(AlertsActions.feedback({comment, messageId: id}));
      setVisible(false);
    } else {
      NotifySendAlertComment();
    }
  }

  useEffect(() => {
    try {
      const unsubscribeOnMessage = messaging().onMessage(handler); // Forenground
      const unsubscribeOpened = messaging().onNotificationOpenedApp(handler); // Background
      messaging().getInitialNotification().then(handler); // Quit

      // Prevent memory leak
      return () => {
        unsubscribeOnMessage();
        unsubscribeOpened();
      };
    } catch (e) {
      Logger.log('Components -> AlertsMessaging:', e);
    }
  }, []);

  /**
   * Render modal
   */
  return (
    <Modal isVisible={visible} style={Styles.Center}>
      <View style={Styles.Modal}>
        <React.Fragment>
          <TouchableOpacity onPress={close}>
            <FeatherIcon
              color={Colors.DarkGray}
              name="x"
              size={25}
              style={Styles.Right}
            />
          </TouchableOpacity>

          <View style={Styles.Center}>
            <Text style={Styles.Emoji}>😉</Text>
            <Text style={Styles.Title}>{translate('alerts-title')}</Text>
            <View style={Styles.Start}>
              <Text style={Styles.Text}>
                {translate('alerts-instructions')}
              </Text>
              <Text style={Styles.Text}>
                {translate('alerts-instructions-step-1')}
              </Text>
              <Text style={Styles.Text}>
                {translate('alerts-instructions-step-2')}
              </Text>
              <Text style={Styles.Text}>
                {translate('alerts-instructions-step-3')}
              </Text>
            </View>
            <TextInput
              editable
              maxLength={300}
              multiline
              onChangeText={setComment}
              placeholder={translate('comments')}
              style={Styles.Input}
              value={comment}
            />
            <Text style={Styles.Info}>{`${
              comment.trim().length
            } caracteres`}</Text>
            <Button callback={Send} text={translate('send')} />
          </View>
        </React.Fragment>
      </View>
    </Modal>
  );
};
