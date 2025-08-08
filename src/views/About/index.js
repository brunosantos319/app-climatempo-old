/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import React, {useState, useEffect} from 'react';
import {useDispatch, useSelector} from 'react-redux';

import {View, Text, TouchableOpacity, Linking} from 'react-native';
import {Navigation} from 'react-native-navigation';
//import Navigator from '~/lib/Navigation/Navigator';

import {ActionCreators as InfosActions} from '~/lib/Store/Ducks/Infos';
import Analytics, {UserEvents} from '~/lib/Analytics';
import Bar from '~/components/Bar';
import Colors from '~/lib/Colors';
import {translate, language, normalizeTranslate} from '~/lib/I18n';
import Logger from '~/lib/Logger';
import {NotifySavedAboutData} from '~/lib/Notify';

import Container from '~/components/Container';
import DatePicker from '~/components/DatePicker';
import InputAnimated from '~/components/InputAnimated';
import LoginButton from '~/components/LoginButton';
import Picker from '~/components/Picker';

import Children from '~/assets/Json/Children.json';
import Cities from '~/assets/Json/Cities.json';
import CivilStatus from '~/assets/Json/CivilStatus.json';
import Genders from '~/assets/Json/Genders.json';
import States from '~/assets/Json/States.json';

import Styles from './styles';
import type {MeteorologicalProps} from './_types';

const About = (props: MeteorologicalProps): React$Node => {
  // Disable drawer menu and set navigation bar
  Navigation.mergeOptions(props.componentId, {
    sideMenu: {
      left: {
        enabled: false,
      },
    },
  });

  // Dispatch and location state
  const dispatch = useDispatch();
  const user = useSelector(state => state.user);
  const infos = useSelector(state => state.infos);
  const {city: actualCity} = useSelector(state => state.slide);
  const {segments} = useSelector(state => state.ads);

  // Local variables
  const [name, setName] = useState(user.name);
  const [birthday, setBirthday] = useState(Format(infos.birthday));
  const [gender, setGender] = useState(infos.gender);
  const [civilStatus, setCivilStatus] = useState(infos.maritalStatus);
  const [children, setChildren] = useState(infos.children);
  const [phone, setPhone] = useState(infos.phone);
  const [state, setState] = useState(infos.city.uf);
  const [city, setCity] = useState(infos.city.localeId);
  const [cities, setCities] = useState([]);

 

  // Save informations about user
  function Save(): void {
    try {
      UserEvents.UserSaveDataProfile();
      const cityName = Cities.filter(item => item.idlocale === city).pop().city;
      let date = '';

      if (birthday && birthday.length) {
        date = birthday.split('/').reverse().join('-');

        const offset = new Date().getTimezoneOffset() / 60;
        date = `${date}T${offset <= 9 ? `0${offset}` : offset}:00:00Z`;
      }

      dispatch(
        InfosActions.change({
          birthday: date,
          children,
          city: {
            localeId: city,
            name: cityName,
            uf: state,
          },
          gender,
          maritalStatus: civilStatus,
          name,
          phone,
        }),
      );
      NotifySavedAboutData();
    } catch (e) {
      Logger.log('View -> About -> Save:', e);
    }
  }

  // Called when state picker is changed
  function StateChanged(): void {
    const fnFilter = item => item.uf === state;
    const fnMap = item => ({
      label: item.city,
      value: item.idlocale,
    });

    setCities(Cities.filter(fnFilter).map(fnMap));
    // $FlowFixMe
    setCity(null);
  }

  function Format(value) {
    const regex = new RegExp('[0-9]{2}/[0-9]{2}/[0-9]{4}', 'g');
    const isFormated = typeof value === 'string' && regex.test(value);

    if (isFormated) {
      return value;
    }

    const date = new Date(value);
    if (date.toString().toLowerCase().indexOf('invalid') !== -1) {
      return null;
    }

    return `${date.getDate() <= 9 ? 0 : ''}${date.getDate()}/${
      date.getMonth() + 1 <= 9 ? 0 : ''
    }${date.getMonth() + 1}/${date.getFullYear()}`;
  }

  function Gender(value: string): void {
    setGender(value);
    Analytics.setUserProperty('gender', value, user);
  }

  // function DeleteAccount(): void {
  //   Navigator.modal(props.componentId, Navigator.views.DELETE_ACCOUNT);
  // }

  async function FormDeleteAccount(): void {
    await Linking.openURL(
      'https://business2.climatempoconsultoria.com.br/descadastro',
    );
  }

  // Update local state when infos or user store was changed
  useEffect(() => {
    setName(user.name);
    setBirthday(Format(infos.birthday));
    setGender(infos.gender);
    setCivilStatus(infos.maritalStatus);
    setChildren(infos.children);
    setPhone(infos.phone);
    setState(infos.city.uf);
    setCity(infos.city.localeId);
  }, [infos, user]);

  // Call update infos data at least once
  useEffect(() => {
    dispatch(InfosActions.fetch());
  }, []);

  useEffect((): void => {
    StateChanged();
  }, [state]);

  useEffect(()=>{
    // Analytics
    Analytics.tracker({
    segments: segments[actualCity],
    user: user,
    view: Analytics.Screens.USER_DATA,
  });
  },[])

  return (
    <React.Fragment>
      <Bar
        componentId={props.componentId}
        title={translate('registration-data')}
        isModal={props.isModal}
        titleColor={Colors.White}
        arrowColor={Colors.White}
      />
      <Container color={Colors.White}>
        <View style={Styles.Container}>
          <InputAnimated
            editable
            callback={setName}
            placeholder={translate('name')}
            value={name}
          />

          <DatePicker
            editable
            callback={value => setBirthday(Format(value))}
            placeholder={translate('birthday')}
            value={birthday}
          />

          <Picker
            type={'gender'}
            callback={Gender}
            placeholder={translate('gender')}
            value={gender}
            items={Genders[normalizeTranslate[language]]}
          />

          <Picker
            type={'civilStatus'}
            callback={setCivilStatus}
            placeholder={translate('civil-state')}
            value={civilStatus}
            items={CivilStatus[normalizeTranslate[language]]}
          />

          <Picker
            type={'children'}
            callback={setChildren}
            placeholder={translate('children')}
            value={children}
            items={Children[normalizeTranslate[language]]}
          />

          <InputAnimated
            editable
            callback={setPhone}
            keyboardType={'numeric'}
            mask="cel-phone"
            placeholder={translate('phone')}
            value={phone}
          />

          <Picker
            type={'state'}
            callback={setState}
            placeholder={translate('state')}
            value={state}
            items={States[normalizeTranslate[language]]}
          />

          <Picker
            type={'city'}
            callback={setCity}
            disabled={!state}
            placeholder={translate('city')}
            value={city}
            items={cities}
          />

          <LoginButton
            type={'save-data-profile'}
            text={translate('save')}
            color={Colors.Denim}
            border={Colors.Denim}
            callback={Save}
          />
          <TouchableOpacity onPress={FormDeleteAccount} style={Styles.Padding}>
            <Text style={Styles.DeleteAccount}>
              {translate('delete-account')}
            </Text>
          </TouchableOpacity>
        </View>
      </Container>
    </React.Fragment>
  );
};

export default About;
