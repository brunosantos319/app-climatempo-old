/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import {all, takeLatest, put, select, call} from 'redux-saga/effects';

import {Fifteen} from '~/services/GraphQL';
import Logger from '~/lib/Logger';

import {
  Types as FifteenTypes,
  ActionCreators as FifteenActions,
} from '~/lib/Store/Ducks/Fifteen';
import Channels from '~/lib/Channels';

function* get(): Generator<Object, Object, Object> {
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

    const params = {localeIds, token};

    data = yield call(Fifteen.fetch, params);
  } catch (e) {
    Logger.log('Sagas -> Fifteen -> Get: ', e);
  } finally {
    if (
      data &&
      data[city] &&
      data[city].days &&
      data[city].days[0] &&
      Object.hasOwnProperty.call(data[city].days[0], 'rain') &&
      Object.hasOwnProperty.call(data[city].days[0].rain, 'precipitation')
    ) {
      Channels({
        tomorrowRain: data[city].days[0].rain.precipitation,
      });
    }

    yield put(FifteenActions.finally(data));
  }
}

function* natives(): Generator<Object, Object, Object> {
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

    const params = {localeIds, token};

    data = yield call(Fifteen.natives, params);
  } catch (e) {
    Logger.log('Sagas -> Fifteen -> Natives: ', e);
  } finally {
    if (
      data &&
      data[city] &&
      data[city].natives &&
      data[city].natives[0] &&
      Object.hasOwnProperty.call(data[city].natives[0], 'mosquito') &&
      Object.hasOwnProperty.call(data[city].natives[0], 'skin')
    ) {
      Channels({
        tomorrowMosquito: data[city].natives[0].mosquito,
        tomorrowSkin: data[city].natives[0].skin,
      });
    }

    yield put(FifteenActions.finallyNatives(data));
  }
}

export default (all([
  takeLatest(FifteenTypes.GET, get),
  takeLatest(FifteenTypes.NATIVES, natives),
]): Array<function>);
