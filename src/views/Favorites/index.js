/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @author Bruno Oliveira <bruno.oliveira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import React, {useState, useMemo, useEffect} from 'react';
import {useSelector} from 'react-redux';
import {View, FlatList, TouchableOpacity, Text} from 'react-native';
import {Navigation} from 'react-native-navigation';

import Container from '~/components/Container';
import Colors from '~/lib/Colors';
import Analytics, {FavoritesEvents} from '~/lib/Analytics';
import Bar from '~/components/Bar';
import {translate} from '~/lib/I18n';
import Navigator from '~/lib/Navigation/Navigator';
import {NotifyLimitFavoriteLocales} from '~/lib/Notify';

import Box from './box';
import Item from './item';
import Styles from './styles';
import type {FavoritesProps} from './_types';

const Favorites = (props: FavoritesProps): React$Node => {
  const [isOpen, setIsOpen] = useState([]);
  const [isEditable, setIsEditable] = useState(false);

  // Disable drawer menu and set navigation bar
  Navigation.mergeOptions(props.componentId, {
    sideMenu: {
      left: {
        enabled: false,
        visible: false,
      },
    },
  });

  // Get data from store
  const {locale} = useSelector(state => state.location);
  const favorites = useSelector(state => state.locales);
  const now = useSelector(state => state.now);
  const user = useSelector(state => state.user);
  const {city: actualCity} = useSelector(state => state.slide);
  const {segments} = useSelector(state => state.ads);


  // Merge data form differents stores
  const set = new Set([locale.id, ...favorites.cities].filter(i => i));
  const cities = Array.from(set);

  // function to sort current location at first place
  function Compare(a, b): number {
    if (a.current) {
      return -1;
    }

    if (b.current) {
      return 1;
    }

    return 0;
  }

  const data = useMemo(
    () =>
      cities
        .map((city, position) => {
          const tmp = now.cities[city];
          return {
            city: tmp && tmp.city && tmp.uf ? `${tmp.city} - ${tmp.uf}` : '--',
            condition: tmp && tmp.icon ? tmp.icon : '1',
            current: city === locale.id,
            enabled: false,
            localeId: tmp && tmp.localeId ? tmp.localeId : '',
            phrase: tmp && tmp.shortPhrase ? tmp.shortPhrase : '--',
            position,
            temperature: tmp && tmp.temperatureNow ? tmp.temperatureNow : '--',
          };
        })
        .sort(Compare),
    [cities],
  );

  // Enable editable mode
  function Edit() {
    setIsEditable(!isEditable);
    isEditable
      ? FavoritesEvents.ConcludeFavorites()
      : FavoritesEvents.EditFavorites();
  }

  const Button = (
    <TouchableOpacity style={Styles.RightButtom} onPress={Edit}>
      <Text style={Styles.ButtonText}>
        {isEditable ? translate('conclude') : translate('edit')}
      </Text>
    </TouchableOpacity>
  );

  // Show notification switch
  function Open(index: number): void {
    if (isOpen.includes(index)) {
      setIsOpen(isOpen.filter(el => el !== index));
    } else {
      setIsOpen([...isOpen, index]);
    }
  }

  // Render notification switch
  function Toggle(index: number, enabled: boolean): React$Node {
    if (!isOpen.includes(index) || isEditable) {
      return null;
    }

    return <Box enabled={enabled} />;
  }

  function Search(): void {
    if (cities.length < 5) {
      FavoritesEvents.AddFavorites();
      Navigator.modal(props.componentId, Navigator.views.FIND);
    } else {
      NotifyLimitFavoriteLocales();
    }
  }

  function Add(): React$Node {
    if (isEditable) {
      return null;
    }
    return (
      <TouchableOpacity style={Styles.Add} onPress={Search}>
        <Text style={Styles.AddText}>+ {translate('Add')}</Text>
      </TouchableOpacity>
    );
  }

  // Render city of list
  function RenderItem({item, index}): React$Node {
    return (
      <Item
        componentId={props.componentId}
        isModal={props.isModal}
        editable={isEditable}
        element={item}
        index={index}
        action={() => Open(index)}
        toggle={Toggle(index, item.enabled)}
      />
    );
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
    <View style={Styles.Block}>
      <Bar
        componentId={props.componentId}
        title={translate('favorites')}
        isModal={props.isModal}
        right={Button}
        color={Colors.Denim}
        titleColor={Colors.White}
        arrowColor={Colors.White}
      />
      <View style={Styles.Alert}>
        <Text style={[Styles.Margin, Styles.Font16]}>
          {translate('favorites-locales')}
        </Text>
        <Text style={[Styles.Phrase, Styles.Margin]}>
          {translate('phrase-favorites-locales')}
        </Text>
      </View>
      <Container padding={0} color={Colors.White}>
        <View style={[Styles.Container, Styles.Height]}>
          <FlatList
            data={data}
            renderItem={RenderItem}
            keyExtractor={item => item.city}
          />
          <View style={Styles.Padding} />
        </View>
      </Container>
      {Add()}
    </View>
  );
};

export default Favorites;
