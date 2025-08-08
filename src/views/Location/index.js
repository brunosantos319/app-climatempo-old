/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import React, {useState, useEffect} from 'react';
import {Navigation} from 'react-native-navigation';
import {View, Text, TouchableOpacity} from 'react-native';
import Entypo from 'react-native-vector-icons/Entypo';
import {useDispatch, useSelector} from 'react-redux';

import Analytics from '~/lib/Analytics';
import Colors from '~/lib/Colors';
import {translate} from '~/lib/I18n';
import Navigator from '~/lib/Navigation/Navigator';
import {ActionCreators as LocationsActions} from '~/lib/Store/Ducks/Location';

import Container from '~/components/Container';
import Input from '~/components/Input';

import Cities from '~/assets/Json/Cities.json';
import Capitals from '~/assets/Json/Capitals.json';
import Styles from './styles';
import type {SearchLocationProps, Item} from './_types';

const SerchLocation = (props: SearchLocationProps): React$Node => {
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
  const location = useSelector(state => state.location);
  const user = useSelector(state => state.user);
  const {city: actualCity} = useSelector(state => state.slide);
  const {segments} = useSelector(state => state.ads);

  // Local variables
  const [city, setCity] = useState(null);
  const [list, setList] = useState([]);

  // Filter cities by text, called when text change
  function Change(value: string): void {
    setCity(value);

    if (value === '') {
      setList([]);
      return;
    }

    const itens = Cities.filter(item => {
      return (
        `${item.city} - ${item.uf}`
          .substring(0, value.length)
          .normalize('NFD')
          .replace(/[\u0300-\u036f]/g, '')
          .toLowerCase()
          .indexOf(
            value
              .normalize('NFD')
              .replace(/[\u0300-\u036f]/g, '')
              .toLocaleLowerCase(),
          ) !== -1
      );
    })
      .sort((a, b) => b.capital - a.capital)
      .sort((a, b) => {
        if (a.city.length < b.city.length) {
          return -1;
        }

        if (a.city.length > b.city.length) {
          return 1;
        }

        return 0;
      })
      .splice(0, 10);

    setList(itens);
  }

  // This render filtered cities
  function RenderItem({item}): React$Node {
    return (
      <TouchableOpacity style={Styles.Top} onPress={() => SelectCity(item)}>
        <View style={Styles.BoxCity}>
          <View style={[Styles.Row, Styles.Top5]}>
            <Entypo color={Colors.Gray} name="location-pin" size={25} />
            <Text style={Styles.CityName}>{`${item.city}, ${item.uf} `}</Text>
          </View>
          <Text style={Styles.Capital}>{Capitals[[item.uf]]}</Text>
        </View>
      </TouchableOpacity>
    );
  }

  // Select city
  function SelectCity(item: Item): void {
    const {latitude, longitude} = item;
    const locale = {
      city: item.idcity,
      id: item.idlocale,
      name: item.city,
      region: item.region,
      uf: item.uf,
    };

    setCity(`${item.city} - ${item.uf}`);
    setList([]);

    dispatch(LocationsActions.set({latitude, longitude}));
    dispatch(LocationsActions.finally(locale));
  }

  // Watch location change
  useEffect((): void => {
    (async () => {
      const locale = Boolean(
        location &&
          location.coords &&
          location.coords.latitude &&
          location.coords.longitude &&
          location &&
          location.locale &&
          location.locale.id &&
          location.locale.uf !== 'ND',
      );

      locale
        ? Navigator.setStackRoot(props.componentId, Navigator.views.HOME)
        : null;
    })();
  }, [location]);

  useEffect(()=>{
    // Analytics
    Analytics.tracker({
    segments: segments[actualCity],
    user: user,
    view: Analytics.Screens.SEARCH_LOCATION,
  });
  },[])

  return (
    <Container color={Colors.White}>
      <View style={Styles.Container}>
        <Text style={Styles.Message}>{translate('location-error-text')}</Text>
        <Input
          style={Styles.Width}
          color={Colors.Mercury}
          callback={Change}
          placeholder={translate('city-text-example')}
          value={city}
          type="off"
        />
        <View style={Styles.Box}>
          {list.map(item => (
            <RenderItem key={item ? String(item.idlocale) : null} item={item} />
          ))}
        </View>
      </View>
    </Container>
  );
};

export default SerchLocation;
