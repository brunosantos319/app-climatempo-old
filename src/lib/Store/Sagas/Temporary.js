/**
 * @author Bruno Oliveira  <bruno.oliveira@climatempo.com.br>
 * @copyright Climatempo
 * @flow
 */
import {all, takeLatest, put, call} from 'redux-saga/effects';
import Logger from '~/lib/Logger';

import {
  Types as TemporaryTypes,
  ActionCreators as TemporaryActions,
} from '~/lib/Store/Ducks/Temporary';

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
    Logger.log('Sagas -> Temporary -> Sync: ', e);
  }
}

// Get Temporary users
function* set(action): Generator<Object, Object, Object> {
  let data = null;

  try {
    data = action.payload.city;
  } catch (e) {
    Logger.log('Sagas -> Temporary -> Get: ', e);
  } finally {
    yield put(TemporaryActions.finally([data]));
    yield call(sync);
  }
}

export default (all([takeLatest(TemporaryTypes.SET, set)]): Array<function>);
