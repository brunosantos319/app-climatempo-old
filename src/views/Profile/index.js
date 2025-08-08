/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import React, {useState, useEffect} from 'react';
import {Navigation} from 'react-native-navigation';
import {useDispatch, useSelector} from 'react-redux';

import {View, Dimensions, Text, TouchableOpacity} from 'react-native';

import Analytics, {UserEvents} from '~/lib/Analytics';
import Colors from '~/lib/Colors';
import {translate} from '~/lib/I18n';
import {NotifyProfile} from '~/lib/Notify';

import Bar from '~/components/Bar';
import Slider from '~/components/Slider';
import Container from '~/components/Container';
import ImageCrop from '~/components/ImageCrop';
import Input from '~/components/Input';
import {ActionCreators as UserActions} from '~/lib/Store/Ducks/User';
import {ActionCreators as MeteorologicalActions} from '~/lib/Store/Ducks/Meteorological';

import Styles from './styles';
import type {ProfileProps} from './_types';

const Profile = (props: ProfileProps): React$Node => {
  // Disable drawer menu and set navigation bar
  Navigation.mergeOptions(props.componentId, {
    sideMenu: {
      left: {
        enabled: false,
        visible: false,
      },
    },
  });

  const dispatch = useDispatch();
  const user = useSelector(state => state.user);
  const meteorological = useSelector(state => state.meteorological);
  const {city: actualCity} = useSelector(state => state.slide);
  const {segments} = useSelector(state => state.ads);


  // Local variables
  const [name, setName] = useState(user.name);
  const [rain, setRain] = useState(meteorological.rain);
  const [chill, setChill] = useState(meteorological.chill);
  const [heat, setHeat] = useState(meteorological.heat);

  function Save(): void {
    dispatch(MeteorologicalActions.set({chill, heat, rain}));
    dispatch(UserActions.name(name));
    NotifyProfile();
  }

  function Button(): React$Node | null {
    if (
      name !== user.name ||
      rain !== meteorological.rain ||
      chill !== meteorological.chill ||
      heat !== meteorological.heat
    ) {
      return (
        <TouchableOpacity style={Styles.RightButtom} onPress={Save}>
          <Text style={Styles.Save}>Salvar</Text>
        </TouchableOpacity>
      );
    }
    UserEvents.ProfileSaveButton();

    return null;
  }

  // Update local state when meteorological store was changed
  useEffect(() => {
    setRain(meteorological.rain);
    setChill(meteorological.chill);
    setHeat(meteorological.heat);
  }, [meteorological]);

  // Call update meteorological data at least once
  useEffect(() => {
    dispatch(MeteorologicalActions.get());
  }, []);

  useEffect(()=>{
    // Analytics
    Analytics.tracker({
    segments: segments[actualCity],
    user: user,
    view: Analytics.Screens.PROFILE,
    });
  },[])

  return (
    <React.Fragment>
      <Bar
        componentId={props.componentId}
        title={translate('profile')}
        isModal={props.isModal}
        titleColor={Colors.White}
        arrowColor={Colors.White}
        right={Button()}
      />
      <Container color={Colors.White} padding={0}>
        <View style={Styles.Container}>
          <ImageCrop width={Dimensions.get('window').width} height={250} />
          <View style={Styles.Box}>
            <Input
              color={Colors.Alabaster}
              callback={setName}
              placeholder={translate('how-you-want-to-be-called')}
              value={name}
              type="name"
              size={25}
            />
          </View>
          <View style={[Styles.Container, Styles.Height]}>
            <View style={Styles.Info}>
              <Text style={Styles.Title}>
                {translate('meteorological-preferences')}
              </Text>
              <Text style={Styles.Message}>
                {translate('preferences-phrase')}
              </Text>
            </View>
            <Slider
              type={'rain'}
              text={translate('rain')}
              value={rain}
              callback={value => setRain(value)}
              border={false}
            />
            <Slider
              type={'chill'}
              text={translate('chill')}
              value={chill}
              callback={value => setChill(value)}
              border={false}
            />
            <Slider
              type={'heat'}
              text={translate('heat')}
              value={heat}
              callback={value => setHeat(value)}
              border={false}
              last
            />
          </View>
        </View>
      </Container>
    </React.Fragment>
  );
};

export default Profile;
