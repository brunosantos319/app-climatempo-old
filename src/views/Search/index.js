/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import React, {useState, useEffect} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {Navigation} from 'react-native-navigation';
import {View, Text, FlatList, TouchableOpacity} from 'react-native';
import EvilIcons from 'react-native-vector-icons/EvilIcons';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Entypo from 'react-native-vector-icons/Entypo';

import Analytics from '~/lib/Analytics';
import Colors from '~/lib/Colors';
import {translate} from '~/lib/I18n';
import {ActionCreators as LocalesActions} from '~/lib/Store/Ducks/Locales';

import Bar from '~/components/Bar';
import Container from '~/components/Container';
import Input from '~/components/Input';

import Cities from '~/assets/Json/Cities.json';
import Capitals from '~/assets/Json/Capitals.json';
import Styles from './styles';
import type {SearchLocationProps, Item} from './_types';

const Find = (props: SearchLocationProps): React$Node => {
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

  // Get data from store
  const {locale} = useSelector(state => state.location);
  const user = useSelector(state => state.user);
  const {city: actualCity} = useSelector(state => state.slide);
  const {segments} = useSelector(state => state.ads);

  // Local variables
  const [city, setCity] = useState(() => null);
  const [list, setList] = useState([]);

  // Filter cities by text, called when text change
  function Change(value: string): void {
    setCity(value);

    if (value === '') {
      setList([]);
      return;
    }

    const items = Cities.filter(item => {
      return (
        `${item.city}, ${item.uf}`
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
      .splice(0, 6);

    setList(items);
  }

  // This render filtered cities
  function RenderItem(item: Item): React$Node {
    return (
      <TouchableOpacity onPress={() => SelectCity(item)}>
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

  const Geolocalization = (
    <React.Fragment>
      <Text style={Styles.Geolocalization}>{translate('geolocation')}</Text>
      <TouchableOpacity onPress={() => SelectCity(locale)}>
        <View style={[Styles.Row, Styles.Border]}>
          <View style={[Styles.Top]}>
            <Text style={Styles.Neighborhood}>
              {locale.name}, {locale.uf}
            </Text>
            <Text style={Styles.Street}>
              {locale.name}, {locale.uf}
            </Text>
          </View>
          <Text style={Styles.Current}>
            <Ionicons name="md-navigate" size={15} />
          </Text>
        </View>
      </TouchableOpacity>
    </React.Fragment>
  );

  function Content(): React$Node | null {
    if (list.length) {
      return (
        <View style={Styles.Box}>
          <FlatList
            data={list}
            renderItem={({item}) => RenderItem(item)}
            keyExtractor={item =>
              item && String(item.idlocale) ? String(item.idlocale) : null
            }
          />
        </View>
      );
    } else if (!city) {
      return <React.Fragment>{Geolocalization}</React.Fragment>;
    }

    return null;
  }

  // Select city
  function SelectCity(item: Item): void {
    setCity(`${item.city}, ${item.uf}`);
    setList([]);
    dispatch(LocalesActions.set(item.idlocale || item.id || null));
    Navigation.dismissModal(props.componentId).then(() => null);
  }

  useEffect(()=>{
    // Analytics
    Analytics.tracker({
    segments: segments[actualCity],
    user: user,
    view: Analytics.Screens.FIND,
    });
  },[])

  return (
    <React.Fragment>
      <Bar
        componentId={props.componentId}
        title={translate('Add-favorite')}
        isModal={props.isModal}
        titleColor={Colors.White}
        arrowColor={Colors.White}
      />
      <Container color={Colors.White} padding={15}>
        <View style={Styles.Container}>
          <View style={Styles.Search}>
            <Text style={Styles.SearchIcon}>
              <EvilIcons name="search" size={25} />
            </Text>
            <Input
              style={Styles.Width}
              color={Colors.Mercury}
              callback={Change}
              placeholder="Buscar cidade"
              value={city}
              type="off"
            />
          </View>
          {Content()}
        </View>
      </Container>
    </React.Fragment>
  );
};

export default Find;
