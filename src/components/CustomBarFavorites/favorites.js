/**
 * @author Bruno Oliveira <bruno.oliveira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import React from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Icon from 'react-native-vector-icons/Ionicons';

import ResolveIcon from '~/lib/ResolveIcon';
import {ActionCreators as SlidesActions} from '~/lib/Store/Ducks/Slide';
import {ActionCreators as AccordionActions} from '~/lib/Store/Ducks/Accordion';

import type {FavoritesProps} from './_types';
import Styles from './styles';

const ListFavorites = (props: FavoritesProps): React$Node | null => {
  const dispatch = useDispatch();
  const Element = ResolveIcon(props.condition);
  const {index} = useSelector(state => state.slide);

  function ScrollTo(position: number) {
    const timeout = setTimeout(() => {
      if (index !== position) {
        const diff = position - index;
        const date = new Date().getTime();
        dispatch(SlidesActions.next({date, diff}));
      }

      return () => clearTimeout(timeout);
    }, 500);

    dispatch(AccordionActions.open(false));
  }

  return (
    <TouchableOpacity
      style={Styles.ContainerFavorites}
      onPress={() => ScrollTo(props.position)}>
      <Element height={40} width={40} />
      <View style={[Styles.AlignCenter, Styles.Row]}>
        <Text style={Styles.CityName}>{props.city}</Text>
        {props.current ? (
          <Text style={Styles.Current}>
            <Icon name="md-navigate" size={15} />
          </Text>
        ) : null}
      </View>
      <View style={Styles.Circle}>
        <AntDesign style={Styles.Arrow} name="arrowright" size={20} />
      </View>
    </TouchableOpacity>
  );
};

export default ListFavorites;
