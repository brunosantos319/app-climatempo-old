/**
 * @author Bruno Oliveira <bruno.oliveira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import React from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {View, Text, TouchableOpacity} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import {Navigation} from 'react-native-navigation';

import {FavoritesEvents} from '~/lib/Analytics';
import Colors from '~/lib/Colors';
import {NotifyRemovedCity} from '~/lib/Notify';
import ResolveIcon from '~/lib/ResolveIcon';
import {ActionCreators as LocalesActions} from '~/lib/Store/Ducks/Locales';
import {ActionCreators as SlidesActions} from '~/lib/Store/Ducks/Slide';
import Logger from '~/lib/Logger';

import Styles from './styles';
import type {ItemProps} from './_types';

const Item = (props: ItemProps): React$Node => {
  const {index} = useSelector(state => state.slide);
  const dispatch = useDispatch();

  function Info() {
    if (!props.editable) {
      return (
        <View style={Styles.Info}>
          <Text
            style={Styles.Temperature}>{`${props.element.temperature}º`}</Text>
        </View>
      );
    }
  }

  function Current(): React$Node | null {
    if (!props.element.current) {
      return null;
    }

    return (
      <Text style={Styles.Current}>
        <Icon name="md-navigate" size={15} />
      </Text>
    );
  }

  function Remove(localeId, city) {
    FavoritesEvents.RemoveFavorites();
    NotifyRemovedCity(city);
    dispatch(LocalesActions.remove(parseInt(localeId, 10)));
  }

  function Action(localeId) {
    const Element = ResolveIcon(props.element.condition);

    if (props.editable) {
      return (
        <TouchableOpacity onPress={() => Remove(localeId, props.element.city)}>
          <Icon
            name="ios-remove-circle"
            color={Colors.Gray}
            size={35}
            style={Styles.Remove}
          />
        </TouchableOpacity>
      );
    }
    return <Element height={40} width={40} />;
  }

  function ScrollTo(position) {
    const timeout = setTimeout(() => {
      if (index !== position.element.position) {
        const diff = position.element.position - index;
        const date = new Date().getTime();
        dispatch(SlidesActions.next({date, diff}));
      }

      return () => clearTimeout(timeout);
    }, 500);

    try {
      props.isModal
        ? Navigation.dismissModal(props.componentId)
        : Navigation.pop(props.componentId);
    } catch (e) {
      Logger.log('View -> Favorites -> Item ->', e);
    }
  }

  return (
    <React.Fragment>
      <TouchableOpacity
        style={[Styles.City, Styles.Row]}
        key={props.element.localeId}
        onPress={() => ScrollTo(props)}>
        {Action(props.element.localeId)}
        <View style={Styles.Left}>
          <View style={[Styles.Row, Styles.AlignCenter]}>
            <Text style={Styles.Name}>{props.element.city}</Text>
            {Current()}
          </View>
          <Text style={Styles.Phrase}>{props.element.phrase}</Text>
        </View>
        {Info()}
      </TouchableOpacity>
      {props.toggle}
    </React.Fragment>
  );
};

export default Item;
