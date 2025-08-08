/**
 * @author Bruno Oliveira <bruno.oliveira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import React, {useState, useEffect} from 'react';
import {useSelector, useDispatch} from 'react-redux';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  FlatList,
  Linking,
  Platform,
} from 'react-native';
import DraggableFlatList from 'react-native-draggable-flatlist';

import Ionicons from 'react-native-vector-icons/Ionicons';
import Feather from 'react-native-vector-icons/Feather';
import {ActionCreators as ShortcutActions} from '~/lib/Store/Ducks/Shortcuts';

import {ShortcutEvents} from '~/lib/Analytics';
import {translate} from '~/lib/I18n';
import Vectors from '~/lib/Vectors';
//import Navigator from '~/lib/Navigation/Navigator';
import Styles from './styles';
import type {ShortcutProps} from './_types';
import Logger from '~/lib/Logger';

const Shortcut = (props: ShortcutProps): React$Node => {
  const dispatch = useDispatch();
  const dataShortcut = useSelector(state => state.shortcuts);

  const allShortcuts = dataShortcut.all;
  const [edit, setEdit] = useState(true);
  const [shortcut, setShorcut] = useState(dataShortcut.default);

  // variables to separate items of more short cut and current shortcut
  const mapShortcuts = shortcut.map(item => item.value);
  const moreShortcuts = allShortcuts.filter(
    item => !mapShortcuts.includes(item.value),
  );

  // function to remove shortcut
  function Remove(current, type): void {
    ShortcutEvents.RemoveItemOnShortcut(type.value);
    setShorcut([...shortcut].filter((item, index) => index !== current));
  }

  // function to add shortcut
  function Add(item): void {
    ShortcutEvents.AddItemOnShortcut(item.value);
    setShorcut([...shortcut, item]);
  }

  // function to redirect link map webview
  async function OpenMap(uri) {
    try {
      ShortcutEvents.TrackShortcut(uri);
      const link = Platform.select({
        android:
          'https://www.climatempo.com.br/mapas?utm_source=app-climatempo&utm_medium=productui&utm_campaign=internal-androidapp-navigation&utm_content=mainmenu-item',
        ios: 'https://www.climatempo.com.br/mapas?utm_source=app-climatempo&utm_medium=productui&utm_campaign=internal-iosapp-navigation&utm_content=mainmenu-item',
      });
      await Linking.openURL(link);
    } catch (error) {
      Logger.log('Components -> FakeMap -> Maps: ', error);
    }

    //Navigator.modal(props.componentId, Navigator.views.MAP, {uri});
  }

  // Function to change options
  function ChangeEdit(): React$Node {
    if (!edit) {
      return List();
    } else {
      return Preference();
    }
  }

  function Edit(): void {
    setEdit(!edit);
    edit
      ? ShortcutEvents.TrackEditShortcut()
      : ShortcutEvents.TrackConcludeShortcut();
  }

  useEffect(() => {
    dispatch(ShortcutActions.change(shortcut));
  }, [shortcut]);

  // Function to render Item of shortcut
  function RenderItem({item, index, drag}): React$Node {
    const Vector = Vectors[item.vector];

    return (
      <TouchableOpacity
        onLongPress={drag}
        delayLongPress={0}
        style={Styles.Padding}>
        <View style={Styles.BoxRenderItem}>
          <TouchableOpacity onPress={() => Remove(index, item)}>
            <Ionicons
              name="ios-remove-circle"
              size={25}
              style={Styles.Remove}
            />
          </TouchableOpacity>
          <Vector height={33} width={33} />
          <Text style={Styles.Item}>{item.text}</Text>
          <Ionicons name="ios-menu" style={Styles.Menu} size={25} />
        </View>
      </TouchableOpacity>
    );
  }

  // List of shortcut and list to add more shotcut
  function List(): React$Node {
    return (
      <React.Fragment>
        <ScrollView>
          <DraggableFlatList
            data={shortcut}
            renderItem={RenderItem}
            keyExtractor={item => `draggable-item-${item.value}`}
            onDragEnd={({data}) => setShorcut(data)}
          />
          <View>
            <View style={Styles.Header}>
              <Text style={Styles.Shortcut}>
                {moreShortcuts.length !== 0
                  ? translate('more-shortcuts')
                  : null}
              </Text>
            </View>
            <FlatList
              data={moreShortcuts}
              renderItem={({item}) => {
                const Vector = Vectors[item.vector];
                return (
                  <View style={Styles.ItemBox}>
                    <TouchableOpacity onPress={() => Add(item)}>
                      <Ionicons
                        name="ios-add-circle"
                        size={25}
                        style={Styles.Add}
                      />
                    </TouchableOpacity>
                    <Vector height={33} width={33} />
                    <Text style={Styles.Item}>{item.text}</Text>
                  </View>
                );
              }}
              keyExtractor={item => item.value}
            />
          </View>
        </ScrollView>
      </React.Fragment>
    );
  }

  // List of preference of shortcut
  function Preference(): React$Node {
    return (
      <FlatList
        data={shortcut}
        renderItem={({item}) => {
          const Vector = Vectors[item.vector];
          return (
            <TouchableOpacity
              onPress={() => OpenMap(item.value)}
              style={Styles.ItemBox}>
              <Vector height={33} width={33} />
              <Text style={Styles.Item}>{item.text}</Text>
            </TouchableOpacity>
          );
        }}
        keyExtractor={item => item.value}
      />
    );
  }

  return (
    <React.Fragment>
      <View style={Styles.Header}>
        <Text style={Styles.Shortcut}>{translate('shortcuts')}</Text>
        <TouchableOpacity style={Styles.Edit} onPress={Edit}>
          <View style={Styles.TitleHeader}>
            <Feather
              name={edit ? 'list' : null}
              size={17}
              style={Styles.List}
            />
            <Text style={Styles.Denim}>
              {edit ? translate('edit') : translate('conclude')}
            </Text>
          </View>
        </TouchableOpacity>
      </View>
      {ChangeEdit()}
    </React.Fragment>
  );
};

export default Shortcut;
