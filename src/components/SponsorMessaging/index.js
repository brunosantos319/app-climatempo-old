/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import React, {useState, useEffect} from 'react';
import {View, TouchableOpacity, Text, Linking, Image} from 'react-native';

import Modal from 'react-native-modal';
import FeatherIcon from 'react-native-vector-icons/Feather';
import messaging from '@react-native-firebase/messaging';

import {UserEvents} from '~/lib/Analytics';
import Button from '~/components/SecundaryButton';
import Colors from '~/lib/Colors';
import Logger from '~/lib/Logger';
import {translate} from '~/lib/I18n';

import Styles from './styles';

export default (): React$Node => {
  const [params, setParams] = useState({});
  const [visible, setVisible] = useState(false);
  const {image, link, title, description} = params;

  /**
   * Close modal
   */
  function close(): void {
    setVisible(false);
  }

  /**
   * Open external url
   */
  function redirect(): void {
    try {
      UserEvents.SponsorLinkOpen();
      close();
      link ? Linking.openURL(link) : null;
    } catch (e) {
      Logger.log('Components -> SponsorMessaging -> redirect:', e);
    }
  }

  /**
   * handler new messages
   * @return {Promise<void>}
   */
  function handler(message: any): void {
    if (message && message.data && message.data.sponsor_title) {
      const {sponsor_description, sponsor_image, sponsor_link, sponsor_title} =
        message.data;

      setParams({
        description: sponsor_description,
        image: sponsor_image,
        link: sponsor_link,
        title: sponsor_title,
      });

      setVisible(true);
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
      Logger.log('Components -> SponsorMessaging:', e);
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
              color={Colors.Gray}
              name="x"
              size={25}
              style={Styles.Right}
            />
          </TouchableOpacity>

          <View style={Styles.Center}>
            <Image source={{uri: image}} style={Styles.Image} />
            <Text style={Styles.Title}>{title}</Text>
            <Text style={Styles.Text}>{description}</Text>
            <Button callback={redirect} text={translate('open')} />
          </View>
        </React.Fragment>
      </View>
    </Modal>
  );
};
