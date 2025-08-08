/**
 * @author Bruno Oliveira <bruno.oliveira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */

import {all, takeLatest, put, select, call} from 'redux-saga/effects';
import {Natives} from '~/services/GraphQL';
import Channels from '~/lib/Channels';
import Logger from '~/lib/Logger';

import {
  Types as NativesTypes,
  ActionCreators as NativesActions,
} from '~/lib/Store/Ducks/Natives';

function* get(action): Generator<Object, Object, Object> {
  let data = null;
  let city = null;

  try {
    const {locale} = yield select(state => state.location);
    const favorites = yield select(state => state.locales);
    const temporary = yield select(state => state.temporary);
    const {token} = yield select(state => state.user);

    city = locale && locale.id ? locale.id : null;
    const set = new Set(
      [city, ...favorites.cities, ...temporary.cities].filter(i => i),
    );
    const localeIds = Array.from(set);

    const params = {localeIds, token, tomorrow: true};

    data = yield call(Natives.get, params);
  } catch (e) {
    Logger.log('Sagas -> Natives -> get: ', e);
  } finally {
    if (
      data &&
      data[city] &&
      Object.hasOwnProperty.call(data[city], 'mosquito') &&
      Object.hasOwnProperty.call(data[city], 'skin')
    ) {
      Channels({
        forecastMosquito: data[city].mosquito,
        forecastSkin: data[city].skin,
        forecastVitaminD: data[city].uv,
      });
    }

    yield put(NativesActions.finally(data));
  }
}

export default (all([takeLatest(NativesTypes.GET, get)]): Array<function>);
