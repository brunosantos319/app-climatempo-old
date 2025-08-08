/**
 * @author Fábio Pereira <fabio.pereira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import {all, takeLatest, put, select, call} from 'redux-saga/effects';
import Logger from '~/lib/Logger';

import {Locales} from '~/services/GraphQL';

import {
  Types as LocalesTypes,
  ActionCreators as LocalesActions,
} from '~/lib/Store/Ducks/Locales';

import {ActionCreators as NowActions} from '~/lib/Store/Ducks/Now';
import {ActionCreators as HourlyActions} from '~/lib/Store/Ducks/Hourly';
import {ActionCreators as TodayActions} from '~/lib/Store/Ducks/Today';
import {ActionCreators as NativesActions} from '~/lib/Store/Ducks/Natives';
import {ActionCreators as FifteenActions} from '~/lib/Store/Ducks/Fifteen';

// Sync another Sagas telling that data was changed
function* sync(): Generator<Object, Object, Object> {
  try {
    yield put(NowActions.get());
    yield put(HourlyActions.temperature());
    yield put(HourlyActions.rain());
    yield put(HourlyActions.humidity());
    yield put(HourlyActions.wind());
    yield put(TodayActions.get());
    yield put(NativesActions.get());
    yield put(FifteenActions.get());
    yield put(FifteenActions.natives());
  } catch (e) {
    Logger.log('Sagas -> Locales -> Sync: ', e);
  }
}

// Get locales users
function* get(): Generator<Object, Object, Object> {
  let data = null;

  try {
    const {token} = yield select(state => state.user);
    const params = {token};

    data = yield call(Locales.get, params);
  } catch (e) {
    Logger.log('Sagas -> Locales -> Get: ', e);
  } finally {
    yield put(LocalesActions.finally(data));
    yield call(sync);
  }
}

// Set locales users
function* set(action): Generator<Object, Object, Object> {
  let data = null;

  try {
    const {token} = yield select(state => state.user);
    const params = {...action.payload, token};

    data = yield call(Locales.set, params);
  } catch (e) {
    Logger.log('Sagas -> Locales -> Get: ', e);
  } finally {
    yield put(LocalesActions.finally(data));
    yield call(sync);
  }
}

// Remove locales users
function* remove(action): Generator<Object, Object, Object> {
  let data = null;

  try {
    const {token} = yield select(state => state.user);
    const params = {...action.payload, token};
    data = yield call(Locales.remove, params);
  } catch (e) {
    Logger.log('Sagas -> Locales -> Get: ', e);
  } finally {
    yield put(LocalesActions.finally(data));
    yield call(sync);
  }
}

export default (all([
  takeLatest(LocalesTypes.GET, get),
  takeLatest(LocalesTypes.SET, set),
  takeLatest(LocalesTypes.REMOVE, remove),
  takeLatest(LocalesTypes.REFRESH, sync),
]): Array<function>);
