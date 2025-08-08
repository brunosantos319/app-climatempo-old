/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import {all, takeLatest, put, select, call} from 'redux-saga/effects';

import {Hourly} from '~/services/GraphQL';
import Logger from '~/lib/Logger';

import {
  Types as HourlyTypes,
  ActionCreators as HourlyActions,
} from '~/lib/Store/Ducks/Hourly';

function* humidity(): Generator<Object, Object, Object> {
  let data = null;

  try {
    const {locale} = yield select(state => state.location);
    const favorites = yield select(state => state.locales);
    const temporary = yield select(state => state.temporary);
    const {token} = yield select(state => state.user);

    const city = locale && locale.id ? locale.id : null;
    const set = new Set(
      [city, ...favorites.cities, ...temporary.cities].filter(i => i),
    );
    const localeIds = Array.from(set);

    const params = {localeIds, token};

    data = yield call(Hourly.humidity, params);
  } catch (e) {
    Logger.log('Sagas -> Hourly -> Humidity: ', e);
  } finally {
    yield put(HourlyActions.finallyHumidity(data));
  }
}

function* rain(): Generator<Object, Object, Object> {
  let data = null;

  try {
    const {locale} = yield select(state => state.location);
    const favorites = yield select(state => state.locales);
    const temporary = yield select(state => state.temporary);
    const {token} = yield select(state => state.user);

    const city = locale && locale.id ? locale.id : null;
    const set = new Set(
      [city, ...favorites.cities, ...temporary.cities].filter(i => i),
    );
    const localeIds = Array.from(set);

    const params = {localeIds, token};

    data = yield call(Hourly.rain, params);
  } catch (e) {
    Logger.log('Sagas -> Hourly -> Rain: ', e);
  } finally {
    yield put(HourlyActions.finallyRain(data));
  }
}

function* temperature(): Generator<Object, Object, Object> {
  let data = null;

  try {
    const {locale} = yield select(state => state.location);
    const favorites = yield select(state => state.locales);
    const temporary = yield select(state => state.temporary);
    const {token} = yield select(state => state.user);

    const city = locale && locale.id ? locale.id : null;
    const set = new Set(
      [city, ...favorites.cities, ...temporary.cities].filter(i => i),
    );
    const localeIds = Array.from(set);

    const params = {localeIds, token};

    data = yield call(Hourly.temperature, params);
  } catch (e) {
    Logger.log('Sagas -> Hourly -> Temperature: ', e);
  } finally {
    yield put(HourlyActions.finallyTemperature(data));
  }
}

function* wind(): Generator<Object, Object, Object> {
  let data = null;

  try {
    const {locale} = yield select(state => state.location);
    const favorites = yield select(state => state.locales);
    const temporary = yield select(state => state.temporary);
    const {token} = yield select(state => state.user);

    const city = locale && locale.id ? locale.id : null;
    const set = new Set(
      [city, ...favorites.cities, ...temporary.cities].filter(i => i),
    );
    const localeIds = Array.from(set);

    const params = {localeIds, token};

    data = yield call(Hourly.wind, params);
  } catch (e) {
    Logger.log('Sagas -> Hourly -> Wind: ', e);
  } finally {
    yield put(HourlyActions.finallyWind(data));
  }
}

export default (all([
  takeLatest(HourlyTypes.HUMIDITY, humidity),
  takeLatest(HourlyTypes.RAIN, rain),
  takeLatest(HourlyTypes.TEMPERATURE, temperature),
  takeLatest(HourlyTypes.WIND, wind),
]): Array<function>);
