/**
 * @author Bruno Oliveira <bruno.oliveira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import React, {useState, useEffect} from 'react';
import {useSelector} from 'react-redux';
import {
  View,
  Text,
  Switch,
  TouchableOpacity,
  FlatList,
  Image,
} from 'react-native';

import Container from '~/components/Container';
import Colors from '~/lib/Colors';
import Analytics from '~/lib/Analytics';
import Bar from '~/components/Bar';
import {translate} from '~/lib/I18n';
import Images from '~/lib/Images';

import Notification from './notification';
import Modal from './modal';

import Styles from './styles';
import type {NotificationsProps} from './_types';

const Notifications = (props: NotificationsProps): React$Node => {
  const user = useSelector(state => state.user);
  const {city: actualCity} = useSelector(state => state.slide);
  const {segments} = useSelector(state => state.ads);

  // Local variables
  const [isEnable, setIsEnable] = useState(false);
  const [isEditable, setIsEditable] = useState(false);

  const data = [
    {
      hour: 'hoje as 17h23',
      localeId: '3477',
      title: 'Alto risco de alagamento a 5km de “Casa”',
      visualized: false,
    },
    {
      hour: 'hoje as 17h23',
      localeId: '3478',
      title: 'Baixo risco de chuva a 200m de “Trabalho”',
      visualized: true,
    },
    {
      hour: 'hoje as 17h23',
      localeId: '3479',
      title: 'Médio risco de Alagamento a 1km de “Trabalho”',
      visualized: false,
    },
  ];

  // Render top bar right button (Edit)
  function Button(): React$Node {
    if (isEnable && data.length > 0) {
      return (
        <TouchableOpacity
          style={Styles.RightButtom}
          onPress={() => setIsEditable(!isEditable)}>
          <Text style={Styles.ButtonText}>
            {isEditable ? translate('cancel') : translate('edit')}
          </Text>
        </TouchableOpacity>
      );
    }
    return null;
  }

  // Information message if is disable to receive notification
  const Disable = (
    <View style={Styles.InfoNotification}>
      {/*
      $FlowFixMe: Literal types are meant to be treated as atomic units, not got at runtime.
      Flow doesn't understand that react-native make a cache from image url as number and it do app more fast.
      */}
      <Image source={Images.Bell} />
      <Text style={[Styles.Text, Styles.Center]}>
        {translate('info-notification')}
      </Text>
      <TouchableOpacity
        style={Styles.Enable}
        onPress={() => setIsEnable(!isEnable)}>
        <Text style={Styles.EnableText}>{translate('enable')}</Text>
      </TouchableOpacity>
    </View>
  );

  // Information message if is eble to receive notification but have not message
  const Empty = (
    <View style={Styles.InfoNotification}>
      {/*
      $FlowFixMe: Literal types are meant to be treated as atomic units, not got at runtime.
      Flow doesn't understand that react-native make a cache from image url as number and it do app more fast.
      */}
      <Image source={Images.BellEmpty} />
      <Text style={[Styles.Text, Styles.Center]}>
        {translate('empty-notification')}
      </Text>
    </View>
  );

  // Mount list of notification
  const List = (
    <FlatList
      data={data}
      renderItem={({item}) => (
        <Notification
          title={item.title}
          hour={item.hour}
          visualized={item.visualized}
        />
      )}
      keyExtractor={item => item.localeId}
    />
  );

  // Condition to show list of notification or show infomation to able notification
  function Content(): React$Node {
    if (!isEnable) {
      return Disable;
    } else {
      return isEnable && data.length > 0 ? List : Empty;
    }
  }

  useEffect(()=>{
    // Analytics
    Analytics.tracker({
    segments: segments[actualCity],
    user: user,
    view: Analytics.Screens.FAVORITE_LOCALES,
    });

  },[])

  return (
    <React.Fragment>
      <Bar
        componentId={props.componentId}
        title={translate('notifications')}
        isModal={props.isModal}
        right={Button()}
        color={Colors.White}
        titleColor={Colors.White}
        arrowColor={Colors.White}
      />
      <Container color={Colors.Denim} padding={0}>
        <React.Fragment>
          <Modal isEditable={isEditable} isEnable={isEnable} />
          <View style={Styles.Container}>
            <View style={[Styles.Notification, Styles.Row]}>
              <View>
                <Text style={Styles.Title}>
                  {translate('receive-notifications')}
                </Text>
                <Text style={Styles.Text}>
                  {translate(isEnable ? 'able' : 'disabled')}
                </Text>
              </View>
              <View style={Styles.Switch}>
                <Switch
                  thumbColor={Colors.White}
                  trackColor={{
                    false: Colors.Gray,
                    true: Colors.Blue,
                  }}
                  onValueChange={setIsEnable}
                  value={isEnable}
                />
              </View>
            </View>
            {Content()}
          </View>
        </React.Fragment>
      </Container>
    </React.Fragment>
  );
};

export default Notifications;
