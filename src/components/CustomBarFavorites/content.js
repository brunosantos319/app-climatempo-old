/**
 * @author Bruno Oliveira <bruno.oliveira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */

import React, {useMemo, useState} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {View, Text, FlatList, TouchableOpacity} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import EvilIcons from 'react-native-vector-icons/EvilIcons';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Entypo from 'react-native-vector-icons/Entypo';

import Input from '~/components/Input';
import ListFavorites from './favorites';

import Cities from '~/assets/Json/Cities.json';
import Capitals from '~/assets/Json/Capitals.json';

import {IsAnonymous} from '~/lib/Anonymous';
import Colors from '~/lib/Colors';
import Navigator from '~/lib/Navigation/Navigator';
import {translate} from '~/lib/I18n';
import {ActionCreators as AccordionActions} from '~/lib/Store/Ducks/Accordion';
import {ActionCreators as TemporaryActions} from '~/lib/Store/Ducks/Temporary';
import {ActionCreators as SlidesActions} from '~/lib/Store/Ducks/Slide';

import Styles from './styles';
import type {ContentProps, Item} from './_types';

const Shortcut = (props: ContentProps): React$Node => {
  const dispatch = useDispatch();

  // Local variables
  const [city, setCity] = useState(() => null);
  const [list, setList] = useState([]);

  // Get data from store
  const {locale} = useSelector(state => state.location);
  const favorites = useSelector(state => state.locales);
  const now = useSelector(state => state.now);
  const {index} = useSelector(state => state.slide);
  const temporary = useSelector(state => state.temporary);
  const user = useSelector(state => state.user);
  const isAnonymous = IsAnonymous(user.email);

  // Merge data form differents stores
  const set = new Set([locale.id, ...favorites.cities].filter(i => i));
  const cities = Array.from(set);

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
      <TouchableOpacity onPress={() => SelectCity(item, null)}>
        <View style={Styles.BoxCity}>
          <View style={[Styles.Row, Styles.Top5]}>
            <Entypo color={Colors.Gray} name="location-pin" size={25} />
            <Text
              style={Styles.ListCityName}>{`${item.city}, ${item.uf} `}</Text>
          </View>
          <Text style={Styles.Capital}>{Capitals[[item.uf]]}</Text>
        </View>
      </TouchableOpacity>
    );
  }

  const Geolocalization = (
    <React.Fragment>
      <Text style={Styles.Geolocalization}>{translate('geolocation')}</Text>
      <TouchableOpacity onPress={() => SelectCity(locale, 0)}>
        <View style={[Styles.Row, Styles.Border]}>
          <View style={[Styles.Top]}>
            <View style={Styles.Row}>
              <Text style={Styles.Neighborhood}>
                {locale.name}, {locale.uf}
              </Text>
              <Text style={Styles.Current}>
                <Ionicons name="md-navigate" size={12} />
              </Text>
            </View>
            <Text style={Styles.Street}>
              {locale.name}, {locale.uf}
            </Text>
          </View>
        </View>
      </TouchableOpacity>
    </React.Fragment>
  );

  function Favorites() {
    if (!isAnonymous) {
      return (
        <React.Fragment>
          <View style={[Styles.Row, Styles.MarginBottom]}>
            <Text style={Styles.Favorites}>
              {translate('favorites-locales')}
            </Text>
            <TouchableOpacity style={Styles.Edit} onPress={GoToFavorites}>
              <Feather name={'edit'} size={15} style={Styles.EditIcon} />
              <Text style={Styles.EditText}>{translate('edit')}</Text>
            </TouchableOpacity>
          </View>
          <FlatList
            data={data}
            renderItem={({item}) => (
              <ListFavorites
                city={item.city}
                condition={item.condition}
                position={item.position}
                current={item.current}
              />
            )}
            keyExtractor={item => String(item.localeId)}
          />
        </React.Fragment>
      );
    }
    return null;
  }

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

  const data = useMemo(() =>
    cities
      .map(
        (value, position) => {
          const tmp = now.cities[value];
          if (tmp && tmp.city && tmp.uf && tmp.localeId) {
            return {
              city: tmp && tmp.city && tmp.uf ? `${tmp.city} - ${tmp.uf}` : '',
              condition: tmp && tmp.icon ? tmp.icon : '1',
              current: value === locale.id,
              enabled: false,
              localeId: tmp && tmp.localeId ? tmp.localeId : '',
              position,
            };
          }

          return null;
        },
        [cities],
      )
      .filter(el => el),
  );

  function ScrollTo(position: number): void {
    const timeout = setTimeout(() => {
      if (index !== position) {
        const diff = position - index;
        const date = new Date().getTime();
        dispatch(SlidesActions.next({date, diff}));
      }

      return () => clearTimeout(timeout);
    }, 500);
  }

  // Select city
  function SelectCity(item: Item, position: number | null): void {
    dispatch(TemporaryActions.set(item.idlocale || item.id || null));
    dispatch(AccordionActions.open(false));
    setCity(`${item.city}, ${item.uf}`);
    setList([]);

    if (position === null) {
      position = temporary.cities.length + cities.length;
    }

    ScrollTo(position);
    setTimeout(() => {
      setCity('');
    }, 2000);
  }

  // Go to favorites locales
  function GoToFavorites(): void {
    dispatch(AccordionActions.open(false));
    Navigator.modal(props.componentId, Navigator.views.FAVORITES);
  }

  return (
    <React.Fragment>
      <View style={Styles.ContainerContent}>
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
        {Favorites()}
      </View>
    </React.Fragment>
  );
};

export default Shortcut;
