/**
 * @author Bruno <bruno.oliveira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import React, {useEffect} from 'react';
import {View, Text} from 'react-native';
import {useSelector} from 'react-redux';

import HeaderIcons from '~/components/HeaderIcons';
import Vectors from '~/lib/Vectors';
import {translate} from '~/lib/I18n';
import {ActionCreators as FifteenActions} from '~/lib/Store/Ducks/Fifteen';

import Styles from './styles';

const NextFiveDays = (): React$Node => {
  const {natives} = useSelector(state => state.fifteen);
  const {city} = useSelector(state => state.slide);

  const data =
    natives &&
    city &&
    natives[city] &&
    natives[city].natives &&
    natives[city].natives.length >= 5
      ? natives[city].natives.slice(0, 5)
      : [];

  useEffect(() => {
    FifteenActions.natives();
  }, []);

  function Item({item}) {
    return (
      <View style={[Styles.ContainerDay, Styles.Flex5]}>
        <View style={[Styles.CircleDate, Styles.Flex1]}>
          <Text style={Styles.Center}>{item.date}</Text>
        </View>
        <View style={Styles.Flex1}>
          <Text style={Styles.Info}>{item.mosquito}</Text>
        </View>
        <View style={Styles.Flex1}>
          <Text style={Styles.Info}>{item.coldFlu}</Text>
        </View>
        <View style={Styles.Flex1}>
          <Text style={Styles.Info}>{item.uv}</Text>
        </View>
        <View style={Styles.Flex1}>
          <Text style={Styles.Info}>{item.skin}</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={Styles.Flex1}>
      <Text style={[Styles.Gray, Styles.MarginTop]}>
        {translate('next-five-days')}
      </Text>
      <View style={Styles.Block}>
        <View style={[Styles.Space, Styles.Flex1]} />
        <View style={Styles.Flex4}>
          <HeaderIcons
            icon={[Vectors.Mosquito, Vectors.Flu, Vectors.Uv, Vectors.Skin]}
            margin={[0, 0, 0, 0]}
          />
          <View style={Styles.Title}>
            <Text style={[Styles.Center, Styles.Size, Styles.Flex1]}>
              {translate('proliferation')}
            </Text>
            <Text style={[Styles.Center, Styles.Size, Styles.Flex1]}>
              {translate('risk')}
            </Text>
            <Text style={[Styles.Center, Styles.Size, Styles.Flex1]}>
              {translate('incidence')}
            </Text>
            <Text style={[Styles.Center, Styles.Size, Styles.Flex1]}>
              {translate('alert')}
            </Text>
          </View>
        </View>
      </View>
      <View>
        {data.map(item => (
          <Item key={item.date} item={item} />
        ))}
      </View>
    </View>
  );
};

export default NextFiveDays;
